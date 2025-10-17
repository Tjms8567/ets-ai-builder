import express from 'express';
import Joi from 'joi';
import { supabase } from '../services/supabase';
import { AIService } from '../services/aiService';
import { authenticateToken, AuthRequest } from '../middleware/auth';
import { requirePlan } from '../middleware/auth';
import { logger } from '../utils/logger';
import { LanguageRequest } from '../middleware/languageMiddleware';
import { aiGenerationRateLimit } from '../middleware/rateLimiter';
import { v4 as uuidv4 } from 'uuid';

const router = express.Router();
const aiService = AIService.getInstance();

// Validation schema
const generationSchema = Joi.object({
  businessType: Joi.string().min(2).max(100).required(),
  features: Joi.array().items(Joi.string()).min(1).max(20).required(),
  language: Joi.string().valid('en', 'bn').required(),
  currency: Joi.string().valid('USD', 'BDT').required(),
  additionalRequirements: Joi.string().max(1000).optional(),
  projectName: Joi.string().min(2).max(100).optional()
});

// Helper function to get bilingual response
const getBilingualResponse = (req: LanguageRequest, enMessage: string, bnMessage: string) => ({
  en: enMessage,
  bn: bnMessage
});

// POST /api/generate
router.post('/', authenticateToken, aiGenerationRateLimit, async (req: AuthRequest, res) => {
  try {
    const { error, value } = generationSchema.validate(req.body);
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

    const { businessType, features, language, currency, additionalRequirements, projectName } = value;
    const userId = req.user!.id;
    const userPlan = req.user!.plan;

    // Check usage limits
    const hasUsageLeft = await aiService.checkUsageLimits(userId, userPlan);
    if (!hasUsageLeft) {
      return res.status(429).json({
        success: false,
        message: getBilingualResponse(
          req,
          'Monthly usage limit exceeded. Please upgrade your plan.',
          'মাসিক ব্যবহারের সীমা অতিক্রম করেছে। অনুগ্রহ করে আপনার প্ল্যান আপগ্রেড করুন।'
        )
      });
    }

    // Create project record
    const projectId = uuidv4();
    const { data: project, error: projectError } = await supabase
      .from('projects')
      .insert({
        id: projectId,
        user_id: userId,
        name: projectName || `${businessType} Website`,
        business_type: businessType,
        features,
        language,
        currency,
        status: 'generating'
      })
      .select('id')
      .single();

    if (projectError) {
      logger.error('Project creation error:', projectError);
      return res.status(500).json({
        success: false,
        message: getBilingualResponse(
          req,
          'Failed to create project',
          'প্রকল্প তৈরি করতে ব্যর্থ'
        )
      });
    }

    // Generate code using AI
    const generationRequest = {
      businessType,
      features,
      language,
      currency,
      additionalRequirements
    };

    const aiResponse = await aiService.generateCode(generationRequest, userPlan);

    if (!aiResponse.success) {
      // Update project status to failed
      await supabase
        .from('projects')
        .update({ status: 'failed' })
        .eq('id', projectId);

      return res.status(500).json({
        success: false,
        message: getBilingualResponse(
          req,
          'AI generation failed',
          'এআই জেনারেশন ব্যর্থ'
        )
      });
    }

    // Save generated code to project
    const { error: updateError } = await supabase
      .from('projects')
      .update({
        generated_code: aiResponse.generatedCode,
        status: 'completed'
      })
      .eq('id', projectId);

    if (updateError) {
      logger.error('Project update error:', updateError);
    }

    // Record AI usage
    await aiService.recordUsage(
      userId,
      projectId,
      aiResponse.model,
      aiResponse.tokensUsed
    );

    logger.info(`Code generated successfully for project ${projectId}`);

    res.json({
      success: true,
      data: {
        projectId,
        generatedCode: aiResponse.generatedCode,
        tokensUsed: aiResponse.tokensUsed,
        model: aiResponse.model
      },
      message: getBilingualResponse(
        req,
        'Code generated successfully',
        'কোড সফলভাবে তৈরি হয়েছে'
      )
    });
  } catch (error) {
    logger.error('Code generation error:', error);
    res.status(500).json({
      success: false,
      message: getBilingualResponse(
        req,
        'Internal server error during code generation',
        'কোড জেনারেশনের সময় অভ্যন্তরীণ সার্ভার ত্রুটি'
      )
    });
  }
});

// GET /api/generate/projects
router.get('/projects', authenticateToken, async (req: AuthRequest, res) => {
  try {
    const userId = req.user!.id;
    const { page = 1, limit = 10 } = req.query;

    const { data: projects, error } = await supabase
      .from('projects')
      .select('id, name, business_type, status, created_at, updated_at')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .range(
        (Number(page) - 1) * Number(limit),
        Number(page) * Number(limit) - 1
      );

    if (error) {
      logger.error('Projects fetch error:', error);
      return res.status(500).json({
        success: false,
        message: getBilingualResponse(
          req,
          'Failed to fetch projects',
          'প্রকল্পগুলি আনতে ব্যর্থ'
        )
      });
    }

    res.json({
      success: true,
      data: { projects },
      message: getBilingualResponse(
        req,
        'Projects retrieved successfully',
        'প্রকল্পগুলি সফলভাবে পুনরুদ্ধার করা হয়েছে'
      )
    });
  } catch (error) {
    logger.error('Projects fetch error:', error);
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

// GET /api/generate/projects/:id
router.get('/projects/:id', authenticateToken, async (req: AuthRequest, res) => {
  try {
    const { id } = req.params;
    const userId = req.user!.id;

    const { data: project, error } = await supabase
      .from('projects')
      .select('*')
      .eq('id', id)
      .eq('user_id', userId)
      .single();

    if (error || !project) {
      return res.status(404).json({
        success: false,
        message: getBilingualResponse(
          req,
          'Project not found',
          'প্রকল্প পাওয়া যায়নি'
        )
      });
    }

    res.json({
      success: true,
      data: { project },
      message: getBilingualResponse(
        req,
        'Project retrieved successfully',
        'প্রকল্প সফলভাবে পুনরুদ্ধার করা হয়েছে'
      )
    });
  } catch (error) {
    logger.error('Project fetch error:', error);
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

// POST /api/generate/regenerate
router.post('/regenerate', authenticateToken, requirePlan('basic'), aiGenerationRateLimit, async (req: AuthRequest, res) => {
  try {
    const { projectId } = req.body;
    const userId = req.user!.id;
    const userPlan = req.user!.plan;

    if (!projectId) {
      return res.status(400).json({
        success: false,
        message: getBilingualResponse(
          req,
          'Project ID is required',
          'প্রকল্প ID প্রয়োজন'
        )
      });
    }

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

    // Check usage limits
    const hasUsageLeft = await aiService.checkUsageLimits(userId, userPlan);
    if (!hasUsageLeft) {
      return res.status(429).json({
        success: false,
        message: getBilingualResponse(
          req,
          'Monthly usage limit exceeded. Please upgrade your plan.',
          'মাসিক ব্যবহারের সীমা অতিক্রম করেছে। অনুগ্রহ করে আপনার প্ল্যান আপগ্রেড করুন।'
        )
      });
    }

    // Regenerate code
    const generationRequest = {
      businessType: project.business_type,
      features: project.features,
      language: project.language,
      currency: project.currency,
      additionalRequirements: req.body.additionalRequirements || ''
    };

    const aiResponse = await aiService.generateCode(generationRequest, userPlan);

    if (!aiResponse.success) {
      return res.status(500).json({
        success: false,
        message: getBilingualResponse(
          req,
          'AI regeneration failed',
          'এআই পুনঃজেনারেশন ব্যর্থ'
        )
      });
    }

    // Update project with new code
    const { error: updateError } = await supabase
      .from('projects')
      .update({
        generated_code: aiResponse.generatedCode,
        status: 'completed',
        updated_at: new Date().toISOString()
      })
      .eq('id', projectId);

    if (updateError) {
      logger.error('Project update error:', updateError);
    }

    // Record AI usage
    await aiService.recordUsage(
      userId,
      projectId,
      aiResponse.model,
      aiResponse.tokensUsed
    );

    res.json({
      success: true,
      data: {
        projectId,
        generatedCode: aiResponse.generatedCode,
        tokensUsed: aiResponse.tokensUsed,
        model: aiResponse.model
      },
      message: getBilingualResponse(
        req,
        'Code regenerated successfully',
        'কোড সফলভাবে পুনঃতৈরি হয়েছে'
      )
    });
  } catch (error) {
    logger.error('Code regeneration error:', error);
    res.status(500).json({
      success: false,
      message: getBilingualResponse(
        req,
        'Internal server error during code regeneration',
        'কোড পুনঃজেনারেশনের সময় অভ্যন্তরীণ সার্ভার ত্রুটি'
      )
    });
  }
});

export default router;