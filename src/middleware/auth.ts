import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { supabase } from '../services/supabase';
import { logger } from '../utils/logger';

export interface AuthRequest extends Request {
  user?: {
    id: string;
    email: string;
    plan: string;
    language_pref: string;
  };
}

export const authenticateToken = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
      return res.status(401).json({
        success: false,
        message: {
          en: 'Access token required',
          bn: 'অ্যাক্সেস টোকেন প্রয়োজন'
        }
      });
    }

    // Verify JWT token
    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as any;
    
    // Get user from Supabase
    const { data: user, error } = await supabase
      .from('users')
      .select('id, email, plan, language_pref')
      .eq('id', decoded.userId)
      .single();

    if (error || !user) {
      return res.status(401).json({
        success: false,
        message: {
          en: 'Invalid token or user not found',
          bn: 'অবৈধ টোকেন বা ব্যবহারকারী পাওয়া যায়নি'
        }
      });
    }

    req.user = user;
    next();
  } catch (error) {
    logger.error('Authentication error:', error);
    return res.status(401).json({
      success: false,
      message: {
        en: 'Invalid token',
        bn: 'অবৈধ টোকেন'
      }
    });
  }
};

export const requirePlan = (requiredPlan: string) => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    const planHierarchy = { free: 0, basic: 1, pro: 2 };
    const userPlanLevel = planHierarchy[req.user?.plan as keyof typeof planHierarchy] || 0;
    const requiredPlanLevel = planHierarchy[requiredPlan as keyof typeof planHierarchy] || 0;

    if (userPlanLevel < requiredPlanLevel) {
      return res.status(403).json({
        success: false,
        message: {
          en: `This feature requires ${requiredPlan} plan or higher`,
          bn: `এই বৈশিষ্ট্যটির জন্য ${requiredPlan} প্ল্যান বা তার বেশি প্রয়োজন`
        }
      });
    }

    next();
  };
};