import express from 'express';
import { supabase } from '../services/supabase';

const router = express.Router();

// Basic health check
router.get('/', (req, res) => {
  res.json({
    success: true,
    message: {
      en: 'Server is healthy',
      bn: 'সার্ভার সুস্থ'
    },
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

// Detailed health check with dependencies
router.get('/detailed', async (req, res) => {
  const health = {
    success: true,
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    services: {
      database: 'unknown',
      github: 'unknown',
      vercel: 'unknown',
      openai: 'unknown',
      stripe: 'unknown'
    }
  };

  try {
    // Check Supabase connection
    const { error: dbError } = await supabase
      .from('users')
      .select('count')
      .limit(1);
    
    health.services.database = dbError ? 'error' : 'healthy';

    // Check GitHub API
    if (process.env.GITHUB_TOKEN) {
      health.services.github = 'configured';
    }

    // Check Vercel API
    if (process.env.VERCEL_TOKEN) {
      health.services.vercel = 'configured';
    }

    // Check OpenAI API
    if (process.env.OPENAI_API_KEY) {
      health.services.openai = 'configured';
    }

    // Check Stripe API
    if (process.env.STRIPE_SECRET_KEY) {
      health.services.stripe = 'configured';
    }

    const hasErrors = Object.values(health.services).some(status => status === 'error');
    health.success = !hasErrors;

    res.status(hasErrors ? 503 : 200).json(health);
  } catch (error) {
    health.success = false;
    res.status(503).json(health);
  }
});

export default router;