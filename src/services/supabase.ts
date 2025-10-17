import { createClient } from '@supabase/supabase-js';
import { logger } from '../utils/logger';

if (!process.env.SUPABASE_URL || !process.env.SUPABASE_ANON_KEY) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_ANON_KEY,
  {
    auth: {
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: false
    }
  }
);

// Test connection on startup
supabase
  .from('users')
  .select('count')
  .limit(1)
  .then(({ error }) => {
    if (error) {
      logger.error('Supabase connection error:', error);
    } else {
      logger.info('Supabase connected successfully');
    }
  })
  .catch((error) => {
    logger.error('Supabase connection failed:', error);
  });