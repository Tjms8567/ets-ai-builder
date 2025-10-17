import dotenv from 'dotenv';

// Load test environment variables
dotenv.config({ path: '.env.test' });

// Set test environment
process.env.NODE_ENV = 'test';
process.env.JWT_SECRET = 'test-jwt-secret';
process.env.SUPABASE_URL = 'https://test.supabase.co';
process.env.SUPABASE_ANON_KEY = 'test-anon-key';

// Mock external services
jest.mock('../services/supabase', () => ({
  supabase: {
    from: jest.fn(() => ({
      select: jest.fn(() => ({
        eq: jest.fn(() => ({
          single: jest.fn(() => Promise.resolve({ data: null, error: null }))
        }))
      })),
      insert: jest.fn(() => ({
        select: jest.fn(() => ({
          single: jest.fn(() => Promise.resolve({ data: { id: 'test-id' }, error: null }))
        }))
      })),
      update: jest.fn(() => ({
        eq: jest.fn(() => Promise.resolve({ data: null, error: null }))
      })),
      delete: jest.fn(() => ({
        eq: jest.fn(() => Promise.resolve({ data: null, error: null }))
      }))
    }))
  }
}));

jest.mock('../services/aiService', () => ({
  AIService: {
    getInstance: jest.fn(() => ({
      generateCode: jest.fn(() => Promise.resolve({
        success: true,
        generatedCode: 'test code',
        tokensUsed: 100,
        model: 'gpt-3.5-turbo'
      })),
      checkUsageLimits: jest.fn(() => Promise.resolve(true)),
      recordUsage: jest.fn(() => Promise.resolve())
    }))
  }
}));

jest.mock('../services/githubService', () => ({
  GitHubService: {
    getInstance: jest.fn(() => ({
      createRepositoryWithFiles: jest.fn(() => Promise.resolve({
        success: true,
        repoUrl: 'https://github.com/test/repo',
        repoId: 123
      }))
    }))
  }
}));

jest.mock('../services/vercelService', () => ({
  VercelService: {
    getInstance: jest.fn(() => ({
      createProject: jest.fn(() => Promise.resolve({
        success: true,
        projectId: 'test-project-id',
        url: 'https://test.vercel.app'
      })),
      deployProject: jest.fn(() => Promise.resolve({
        success: true,
        deploymentUrl: 'https://test.vercel.app',
        deploymentId: 'test-deployment-id'
      }))
    }))
  }
}));

jest.mock('../services/paymentService', () => ({
  PaymentService: {
    getInstance: jest.fn(() => ({
      createStripeCustomer: jest.fn(() => Promise.resolve({
        success: true,
        customerId: 'test-customer-id'
      })),
      createStripeCheckoutSession: jest.fn(() => Promise.resolve({
        success: true,
        sessionId: 'test-session-id',
        url: 'https://checkout.stripe.com/test'
      })),
      getPricing: jest.fn(() => ({
        basic: { price: 9.99, features: [] },
        pro: { price: 29.99, features: [] }
      }))
    }))
  }
}));