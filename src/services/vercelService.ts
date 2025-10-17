import { Vercel } from '@vercel/client';
import { logger } from '../utils/logger';

export class VercelService {
  private static instance: VercelService;
  private vercel: Vercel;

  constructor() {
    if (!process.env.VERCEL_TOKEN) {
      throw new Error('VERCEL_TOKEN environment variable is required');
    }

    this.vercel = new Vercel({
      token: process.env.VERCEL_TOKEN,
    });
  }

  static getInstance(): VercelService {
    if (!VercelService.instance) {
      VercelService.instance = new VercelService();
    }
    return VercelService.instance;
  }

  async createProject(
    name: string,
    gitRepository: string,
    framework: string = 'create-react-app'
  ): Promise<{ success: boolean; projectId?: string; url?: string; error?: string }> {
    try {
      logger.info(`Creating Vercel project: ${name}`);

      const project = await this.vercel.projects.create({
        name: name.toLowerCase().replace(/[^a-z0-9-]/g, '-'),
        gitRepository: {
          type: 'github',
          repo: gitRepository,
        },
        framework,
        buildCommand: 'npm run build',
        outputDirectory: 'build',
        installCommand: 'npm install',
        devCommand: 'npm start',
        env: {
          // Add environment variables for Supabase
          NEXT_PUBLIC_SUPABASE_URL: process.env.SUPABASE_URL || '',
          NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.SUPABASE_ANON_KEY || '',
        }
      });

      const projectId = project.id;
      const url = project.targets?.production?.url;

      logger.info(`Vercel project created successfully: ${url}`);

      return {
        success: true,
        projectId,
        url
      };
    } catch (error: any) {
      logger.error('Vercel project creation error:', error);
      return {
        success: false,
        error: error.message || 'Failed to create Vercel project'
      };
    }
  }

  async deployProject(
    projectId: string,
    gitRepository: string,
    branch: string = 'main'
  ): Promise<{ success: boolean; deploymentUrl?: string; deploymentId?: string; error?: string }> {
    try {
      logger.info(`Deploying Vercel project: ${projectId}`);

      const deployment = await this.vercel.deployments.create({
        projectId,
        gitRepository: {
          type: 'github',
          repo: gitRepository,
          ref: branch,
        },
        target: 'production',
        env: {
          // Add environment variables
          NEXT_PUBLIC_SUPABASE_URL: process.env.SUPABASE_URL || '',
          NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.SUPABASE_ANON_KEY || '',
          NODE_ENV: 'production',
        }
      });

      const deploymentUrl = deployment.url;
      const deploymentId = deployment.id;

      logger.info(`Vercel deployment created successfully: ${deploymentUrl}`);

      return {
        success: true,
        deploymentUrl,
        deploymentId
      };
    } catch (error: any) {
      logger.error('Vercel deployment error:', error);
      return {
        success: false,
        error: error.message || 'Failed to deploy project'
      };
    }
  }

  async getProject(projectId: string): Promise<{ success: boolean; data?: any; error?: string }> {
    try {
      const project = await this.vercel.projects.get(projectId);

      return {
        success: true,
        data: project
      };
    } catch (error: any) {
      logger.error('Vercel project fetch error:', error);
      return {
        success: false,
        error: error.message || 'Failed to fetch project'
      };
    }
  }

  async getDeployments(projectId: string): Promise<{ success: boolean; data?: any[]; error?: string }> {
    try {
      const deployments = await this.vercel.deployments.list({
        projectId,
        limit: 10
      });

      return {
        success: true,
        data: deployments
      };
    } catch (error: any) {
      logger.error('Vercel deployments fetch error:', error);
      return {
        success: false,
        error: error.message || 'Failed to fetch deployments'
      };
    }
  }

  async deleteProject(projectId: string): Promise<{ success: boolean; error?: string }> {
    try {
      await this.vercel.projects.delete(projectId);

      logger.info(`Vercel project deleted: ${projectId}`);
      return { success: true };
    } catch (error: any) {
      logger.error('Vercel project deletion error:', error);
      return {
        success: false,
        error: error.message || 'Failed to delete project'
      };
    }
  }

  async getProjectDomains(projectId: string): Promise<{ success: boolean; data?: any[]; error?: string }> {
    try {
      const domains = await this.vercel.domains.list({
        projectId
      });

      return {
        success: true,
        data: domains
      };
    } catch (error: any) {
      logger.error('Vercel domains fetch error:', error);
      return {
        success: false,
        error: error.message || 'Failed to fetch domains'
      };
    }
  }

  async addCustomDomain(
    projectId: string,
    domain: string
  ): Promise<{ success: boolean; error?: string }> {
    try {
      await this.vercel.domains.create({
        name: domain,
        projectId
      });

      logger.info(`Custom domain added: ${domain} to project ${projectId}`);
      return { success: true };
    } catch (error: any) {
      logger.error('Vercel custom domain addition error:', error);
      return {
        success: false,
        error: error.message || 'Failed to add custom domain'
      };
    }
  }
}