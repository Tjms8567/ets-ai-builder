export interface User {
  id: string;
  email: string;
  phone?: string;
  plan: 'free' | 'basic' | 'pro';
  language_pref: 'en' | 'bn';
  created_at: string;
  updated_at: string;
  stripe_customer_id?: string;
  ssl_customer_id?: string;
}

export interface Project {
  id: string;
  user_id: string;
  name: string;
  business_type: string;
  features: string[];
  language: 'en' | 'bn';
  currency: 'USD' | 'BDT';
  generated_code: string;
  github_repo_url?: string;
  vercel_deployment_url?: string;
  status: 'generating' | 'completed' | 'failed';
  created_at: string;
  updated_at: string;
}

export interface GenerationRequest {
  businessType: string;
  features: string[];
  language: 'en' | 'bn';
  currency: 'USD' | 'BDT';
  additionalRequirements?: string;
}

export interface AIGenerationResponse {
  success: boolean;
  generatedCode: string;
  previewUrl?: string;
  tokensUsed: number;
  model: string;
}

export interface GitHubRepoResponse {
  success: boolean;
  repoUrl: string;
  repoId: number;
}

export interface VercelDeploymentResponse {
  success: boolean;
  deploymentUrl: string;
  projectId: string;
}

export interface PaymentResponse {
  success: boolean;
  paymentUrl?: string;
  sessionId?: string;
  message: {
    en: string;
    bn: string;
  };
}

export interface BilingualMessage {
  en: string;
  bn: string;
}

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message: BilingualMessage;
  error?: string;
}