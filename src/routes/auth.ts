import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import Joi from 'joi';
import { supabase } from '../services/supabase';
import { logger } from '../utils/logger';
import { LanguageRequest } from '../middleware/languageMiddleware';
import { authRateLimit } from '../middleware/rateLimiter';

const router = express.Router();

// Validation schemas
const signupSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  language_pref: Joi.string().valid('en', 'bn').default('en')
});

const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required()
});

const oauthSchema = Joi.object({
  provider: Joi.string().valid('google').required(),
  token: Joi.string().required()
});

// Helper function to generate JWT
const generateToken = (userId: string): string => {
  return jwt.sign({ userId }, process.env.JWT_SECRET!, { expiresIn: '7d' });
};

// Helper function to get bilingual response
const getBilingualResponse = (req: LanguageRequest, enMessage: string, bnMessage: string) => ({
  en: enMessage,
  bn: bnMessage
});

// POST /api/auth/signup
router.post('/signup', authRateLimit, async (req: LanguageRequest, res) => {
  try {
    const { error, value } = signupSchema.validate(req.body);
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

    const { email, password, language_pref } = value;

    // Check if user already exists
    const { data: existingUser } = await supabase
      .from('users')
      .select('id')
      .eq('email', email)
      .single();

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: getBilingualResponse(
          req,
          'User already exists with this email',
          'এই ইমেইল দিয়ে ইতিমধ্যে একটি ব্যবহারকারী রয়েছে'
        )
      });
    }

    // Hash password
    const saltRounds = 12;
    const passwordHash = await bcrypt.hash(password, saltRounds);

    // Create user
    const { data: user, error: createError } = await supabase
      .from('users')
      .insert({
        email,
        password_hash: passwordHash,
        language_pref,
        is_verified: false
      })
      .select('id, email, plan, language_pref, created_at')
      .single();

    if (createError) {
      logger.error('User creation error:', createError);
      return res.status(500).json({
        success: false,
        message: getBilingualResponse(
          req,
          'Failed to create user',
          'ব্যবহারকারী তৈরি করতে ব্যর্থ'
        )
      });
    }

    // Generate JWT token
    const token = generateToken(user.id);

    logger.info(`New user registered: ${email}`);

    res.status(201).json({
      success: true,
      data: {
        user: {
          id: user.id,
          email: user.email,
          plan: user.plan,
          language_pref: user.language_pref
        },
        token
      },
      message: getBilingualResponse(
        req,
        'User created successfully',
        'ব্যবহারকারী সফলভাবে তৈরি হয়েছে'
      )
    });
  } catch (error) {
    logger.error('Signup error:', error);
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

// POST /api/auth/login
router.post('/login', authRateLimit, async (req: LanguageRequest, res) => {
  try {
    const { error, value } = loginSchema.validate(req.body);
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

    const { email, password } = value;

    // Get user with password hash
    const { data: user, error: fetchError } = await supabase
      .from('users')
      .select('id, email, password_hash, plan, language_pref, is_verified')
      .eq('email', email)
      .single();

    if (fetchError || !user) {
      return res.status(401).json({
        success: false,
        message: getBilingualResponse(
          req,
          'Invalid email or password',
          'অবৈধ ইমেইল বা পাসওয়ার্ড'
        )
      });
    }

    // Verify password
    const isValidPassword = await bcrypt.compare(password, user.password_hash);
    if (!isValidPassword) {
      return res.status(401).json({
        success: false,
        message: getBilingualResponse(
          req,
          'Invalid email or password',
          'অবৈধ ইমেইল বা পাসওয়ার্ড'
        )
      });
    }

    // Generate JWT token
    const token = generateToken(user.id);

    logger.info(`User logged in: ${email}`);

    res.json({
      success: true,
      data: {
        user: {
          id: user.id,
          email: user.email,
          plan: user.plan,
          language_pref: user.language_pref,
          is_verified: user.is_verified
        },
        token
      },
      message: getBilingualResponse(
        req,
        'Login successful',
        'লগইন সফল'
      )
    });
  } catch (error) {
    logger.error('Login error:', error);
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

// POST /api/auth/oauth/google
router.post('/oauth/google', authRateLimit, async (req: LanguageRequest, res) => {
  try {
    const { error, value } = oauthSchema.validate(req.body);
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

    const { token } = value;

    // Verify Google token (simplified - in production, use Google's verification)
    // For now, we'll assume the token is valid and contains user info
    // In a real implementation, you'd verify the token with Google's API
    
    // Extract user info from token (this is a placeholder)
    // In reality, you'd decode the JWT or call Google's userinfo endpoint
    const userInfo = {
      email: 'user@example.com', // This would come from Google
      name: 'User Name',
      language_pref: req.language || 'en'
    };

    // Check if user exists
    let { data: user } = await supabase
      .from('users')
      .select('id, email, plan, language_pref, is_verified')
      .eq('email', userInfo.email)
      .single();

    // Create user if doesn't exist
    if (!user) {
      const { data: newUser, error: createError } = await supabase
        .from('users')
        .insert({
          email: userInfo.email,
          language_pref: userInfo.language_pref,
          is_verified: true
        })
        .select('id, email, plan, language_pref, is_verified')
        .single();

      if (createError) {
        logger.error('OAuth user creation error:', createError);
        return res.status(500).json({
          success: false,
          message: getBilingualResponse(
            req,
            'Failed to create user',
            'ব্যবহারকারী তৈরি করতে ব্যর্থ'
          )
        });
      }

      user = newUser;
    }

    // Generate JWT token
    const jwtToken = generateToken(user.id);

    logger.info(`OAuth login: ${userInfo.email}`);

    res.json({
      success: true,
      data: {
        user: {
          id: user.id,
          email: user.email,
          plan: user.plan,
          language_pref: user.language_pref,
          is_verified: user.is_verified
        },
        token: jwtToken
      },
      message: getBilingualResponse(
        req,
        'OAuth login successful',
        'OAuth লগইন সফল'
      )
    });
  } catch (error) {
    logger.error('OAuth login error:', error);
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

// GET /api/auth/me
router.get('/me', async (req: LanguageRequest, res) => {
  try {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
      return res.status(401).json({
        success: false,
        message: getBilingualResponse(
          req,
          'Access token required',
          'অ্যাক্সেস টোকেন প্রয়োজন'
        )
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as any;
    
    const { data: user, error } = await supabase
      .from('users')
      .select('id, email, plan, language_pref, is_verified, created_at')
      .eq('id', decoded.userId)
      .single();

    if (error || !user) {
      return res.status(401).json({
        success: false,
        message: getBilingualResponse(
          req,
          'Invalid token or user not found',
          'অবৈধ টোকেন বা ব্যবহারকারী পাওয়া যায়নি'
        )
      });
    }

    res.json({
      success: true,
      data: { user },
      message: getBilingualResponse(
        req,
        'User profile retrieved',
        'ব্যবহারকারী প্রোফাইল পুনরুদ্ধার করা হয়েছে'
      )
    });
  } catch (error) {
    logger.error('Get user profile error:', error);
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

export default router;