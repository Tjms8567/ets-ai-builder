import express from 'express';
import Joi from 'joi';
import { supabase } from '../services/supabase';
import { VercelService } from '../services/vercelService';
import { authenticateToken, AuthRequest } from '../middleware/auth';
import { logger } from '../utils/logger';
import { LanguageRequest } from '../middleware/languageMiddleware';
import { integrationRateLimit } from '../middleware/rateLimiter';

const router = express.Router();
const vercelService = VercelService.getInstance();

// Validation schemas
const deploySchema = Joi.object({
  projectId: Joi.string().uuid().required(),
  customDomain: Joi.string().optional(),
  framework: Joi.string().valid('create-react-app', 'nextjs', 'vue', 'nuxt').default('create-react-app')
});

// Helper function to get bilingual response
const getBilingualResponse = (req: LanguageRequest, enMessage: string, bnMessage: string) => ({
  en: enMessage,
  bn: bnMessage
});

// POST /api/deploy
router.post('/', authenticateToken, integrationRateLimit, async (req: AuthRequest, res) => {
  try {
    const { error, value } = deploySchema.validate(req.body);
    if (error) {
      return res.status(400).json({
        success: false,
        message: getBilingualResponse(
          req,
          'Validation error: ' + error.details[0].message,
          'যাচাইকরণ ত্রুটি: ' + error.details[0].message
        )
      });
    }

    const { projectId, customDomain, framework } = value;
    const userId = req.user!.id;

    // Get project details
    const { data: project, error: projectError } = await supabase
      .from('projects')
      .select('*')
      .eq('id', projectId)
      .eq('user_id', userId)
      .single();

    if (projectError || !project) {
      return res.status(404).json({
        success: false,
        message: getBilingualResponse(
          req,
          'Project not found',
          'প্রকল্প পাওয়া যায়নি'
        )
      });
    }

    if (!project.github_repo_url) {
      return res.status(400).json({
        success: false,
        message: getBilingualResponse(
          req,
          'GitHub repository not found. Please create a GitHub repository first.',
          'গিটহাব রিপোজিটরি পাওয়া যায়নি। অনুগ্রহ করে প্রথমে একটি গিটহাব রিপোজিটরি তৈরি করুন।'
        )
      });
    }

    // Extract repository name from GitHub URL
    const repoUrl = project.github_repo_url;
    const urlParts = repoUrl.split('/');
    const repoName = urlParts[urlParts.length - 1];
    const repoOwner = urlParts[urlParts.length - 2];
    const gitRepository = `${repoOwner}/${repoName}`;

    // Create Vercel project
    const projectResult = await vercelService.createProject(
      project.name,
      gitRepository,
      framework
    );

    if (!projectResult.success) {
      return res.status(500).json({
        success: false,
        message: getBilingualResponse(
          req,
          'Failed to create Vercel project: ' + projectResult.error,
          'ভার্সেল প্রকল্প তৈরি করতে ব্যর্থ: ' + projectResult.error
        )
      });
    }

    // Deploy the project
    const deploymentResult = await vercelService.deployProject(
      projectResult.projectId!,
      gitRepository
    );

    if (!deploymentResult.success) {
      return res.status(500).json({
        success: false,
        message: getBilingualResponse(
          req,
          'Failed to deploy project: ' + deploymentResult.error,
          'প্রকল্প ডেপ্লয় করতে ব্যর্থ: ' + deploymentResult.error
        )
      });
    }

    // Add custom domain if provided
    if (customDomain) {
      const domainResult = await vercelService.addCustomDomain(
        projectResult.projectId!,
        customDomain
      );

      if (!domainResult.success) {
        logger.warn(`Failed to add custom domain: ${domainResult.error}`);
      }
    }

    // Update project with Vercel deployment URL
    const { error: updateError } = await supabase
      .from('projects')
      .update({
        vercel_deployment_url: deploymentResult.deploymentUrl,
        updated_at: new Date().toISOString()
      })
      .eq('id', projectId);

    if (updateError) {
      logger.error('Project update error:', updateError);
    }

    logger.info(`Vercel deployment created for project ${projectId}: ${deploymentResult.deploymentUrl}`);

    res.json({
      success: true,
      data: {
        deploymentUrl: deploymentResult.deploymentUrl,
        projectId: projectResult.projectId,
        deploymentId: deploymentResult.deploymentId,
        customDomain: customDomain || null
      },
      message: getBilingualResponse(
        req,
        'Project deployed successfully to Vercel',
        'প্রকল্প সফলভাবে ভার্সেলে ডেপ্লয় করা হয়েছে'
      )
    });
  } catch (error) {
    logger.error('Vercel deployment error:', error);
    res.status(500).json({
      success: false,
      message: getBilingualResponse(
        req,
        'Internal server error during deployment',
        'ডেপ্লয়মেন্টের সময় অভ্যন্তরীণ সার্ভার ত্রুটি'
      )
    });
  }
});

// GET /api/deploy/projects
router.get('/projects', authenticateToken, async (req: AuthRequest, res) => {
  try {
    const userId = req.user!.id;
    const { page = 1, limit = 10 } = req.query;

    const { data: projects, error } = await supabase
      .from('projects')
      .select('id, name, vercel_deployment_url, created_at, updated_at')
      .eq('user_id', userId)
      .not('vercel_deployment_url', 'is', null)
      .order('updated_at', { ascending: false })
      .range(
        (Number(page) - 1) * Number(limit),
        Number(page) * Number(limit) - 1
      );

    if (error) {
      logger.error('Deployed projects fetch error:', error);
      return res.status(500).json({
        success: false,
        message: getBilingualResponse(
          req,
          'Failed to fetch deployed projects',
          'ডেপ্লয় করা প্রকল্পগুলি আনতে ব্যর্থ'
        )
      });
    }

    res.json({
      success: true,
      data: { projects },
      message: getBilingualResponse(
        req,
        'Deployed projects retrieved successfully',
        'ডেপ্লয় করা প্রকল্পগুলি সফলভাবে পুনরুদ্ধার করা হয়েছে'
      )
    });
  } catch (error) {
    logger.error('Deployed projects fetch error:', error);
    res.status(500).json({
      success: false,
      message: getBilingualResponse(
        req,
        'Internal server error',
        'অভ্যন্তরীণ সার্ভার ত্রুটি'
      )
    });
  }
});

// GET /api/deploy/projects/:id/status
router.get('/projects/:id/status', authenticateToken, async (req: AuthRequest, res) => {
  try {
    const { id } = req.params;
    const userId = req.user!.id;

    // Get project details
    const { data: project, error: projectError } = await supabase
      .from('projects')
      .select('vercel_deployment_url')
      .eq('id', id)
      .eq('user_id', userId)
      .single();

    if (projectError || !project || !project.vercel_deployment_url) {
      return res.status(404).json({
        success: false,
        message: getBilingualResponse(
          req,
          'Project or deployment not found',
          'প্রকল্প বা ডেপ্লয়মেন্ট পাওয়া যায়নি'
        )
      });
    }

    // Extract project ID from deployment URL or use a stored project ID
    // For now, we'll return basic status
    res.json({
      success: true,
      data: {
        status: 'deployed',
        url: project.vercel_deployment_url,
        lastDeployed: new Date().toISOString()
      },
      message: getBilingualResponse(
        req,
        'Deployment status retrieved',
        'ডেপ্লয়মেন্ট অবস্থা পুনরুদ্ধার করা হয়েছে'
      )
    });
  } catch (error) {
    logger.error('Deployment status fetch error:', error);
    res.status(500).json({
      success: false,
      message: getBilingualResponse(
        req,
        'Internal server error',
        'অভ্যন্তরীণ সার্ভার ত্রুটি'
      )
    });
  }
});

// DELETE /api/deploy/projects/:id
router.delete('/projects/:id', authenticateToken, async (req: AuthRequest, res) => {
  try {
    const { id } = req.params;
    const userId = req.user!.id;

    // Get project details
    const { data: project, error: projectError } = await supabase
      .from('projects')
      .select('vercel_deployment_url')
      .eq('id', id)
      .eq('user_id', userId)
      .single();

    if (projectError || !project || !project.vercel_deployment_url) {
      return res.status(404).json({
        success: false,
        message: getBilingualResponse(
          req,
          'Project or deployment not found',
          'প্রকল্প বা ডেপ্লয়মেন্ট পাওয়া যায়নি'
        )
      });
    }

    // Note: In a real implementation, you'd need to store the Vercel project ID
    // and use it to delete the project from Vercel
    // For now, we'll just remove the deployment URL from our database

    // Update project to remove Vercel deployment URL
    const { error: updateError } = await supabase
      .from('projects')
      .update({
        vercel_deployment_url: null,
        updated_at: new Date().toISOString()
      })
      .eq('id', id);

    if (updateError) {
      logger.error('Project update error:', updateError);
      return res.status(500).json({
        success: false,
        message: getBilingualResponse(
          req,
          'Failed to remove deployment',
          'ডেপ্লয়মেন্ট সরাতে ব্যর্থ'
        )
      });
    }

    logger.info(`Vercel deployment removed for project ${id}`);

    res.json({
      success: true,
      message: getBilingualResponse(
        req,
        'Deployment removed successfully',
        'ডেপ্লয়মেন্ট সফলভাবে সরানো হয়েছে'
      )
    });
  } catch (error) {
    logger.error('Deployment removal error:', error);
    res.status(500).json({
      success: false,
      message: getBilingualResponse(
        req,
        'Internal server error during deployment removal',
        'ডেপ্লয়মেন্ট সরানোর সময় অভ্যন্তরীণ সার্ভার ত্রুটি'
      )
    });
  }
});

export default router;