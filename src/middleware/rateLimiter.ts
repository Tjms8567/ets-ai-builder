import rateLimit from 'express-rate-limit';
import { Request, Response } from 'express';
import { LanguageRequest } from './languageMiddleware';

// Different rate limits for different endpoints
export const createRateLimit = (windowMs: number, max: number, message?: { en: string; bn: string }) => {
  return rateLimit({
    windowMs,
    max,
    message: message || {
      en: 'Too many requests from this IP, please try again later.',
      bn: 'এই IP থেকে অনেক বেশি অনুরোধ, অনুগ্রহ করে পরে আবার চেষ্টা করুন।'
    },
    standardHeaders: true,
    legacyHeaders: false,
    handler: (req: LanguageRequest, res: Response) => {
      const language = req.language || 'en';
      const errorMessage = language === 'bn' 
        ? 'অত্যধিক অনুরোধ, অনুগ্রহ করে পরে আবার চেষ্টা করুন।'
        : 'Too many requests, please try again later.';
      
      res.status(429).json({
        success: false,
        message: {
          en: 'Too many requests, please try again later.',
          bn: 'অত্যধিক অনুরোধ, অনুগ্রহ করে পরে আবার চেষ্টা করুন।'
        },
        retryAfter: Math.round(windowMs / 1000)
      });
    }
  });
};

// General API rate limit
export const generalRateLimit = createRateLimit(
  15 * 60 * 1000, // 15 minutes
  100, // 100 requests per window
  {
    en: 'Too many requests from this IP, please try again later.',
    bn: 'এই IP থেকে অনেক বেশি অনুরোধ, অনুগ্রহ করে পরে আবার চেষ্টা করুন।'
  }
);

// Auth endpoints rate limit (stricter)
export const authRateLimit = createRateLimit(
  15 * 60 * 1000, // 15 minutes
  10, // 10 requests per window
  {
    en: 'Too many authentication attempts, please try again later.',
    bn: 'অত্যধিক প্রমাণীকরণের চেষ্টা, অনুগ্রহ করে পরে আবার চেষ্টা করুন।'
  }
);

// AI generation rate limit (very strict)
export const aiGenerationRateLimit = createRateLimit(
  60 * 60 * 1000, // 1 hour
  5, // 5 requests per hour
  {
    en: 'AI generation rate limit exceeded, please try again later.',
    bn: 'এআই জেনারেশন হার সীমা অতিক্রম করেছে, অনুগ্রহ করে পরে আবার চেষ্টা করুন।'
  }
);

// Payment endpoints rate limit
export const paymentRateLimit = createRateLimit(
  15 * 60 * 1000, // 15 minutes
  5, // 5 requests per window
  {
    en: 'Too many payment requests, please try again later.',
    bn: 'অত্যধিক পেমেন্ট অনুরোধ, অনুগ্রহ করে পরে আবার চেষ্টা করুন।'
  }
);

// GitHub/Vercel integration rate limit
export const integrationRateLimit = createRateLimit(
  15 * 60 * 1000, // 15 minutes
  20, // 20 requests per window
  {
    en: 'Too many integration requests, please try again later.',
    bn: 'অত্যধিক ইন্টিগ্রেশন অনুরোধ, অনুগ্রহ করে পরে আবার চেষ্টা করুন।'
  }
);