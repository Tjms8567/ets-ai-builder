import { Request, Response, NextFunction } from 'express';
import { logger } from '../utils/logger';

export interface AppError extends Error {
  statusCode?: number;
  isOperational?: boolean;
}

export const errorHandler = (
  err: AppError,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  let error = { ...err };
  error.message = err.message;

  // Log error
  logger.error({
    message: err.message,
    stack: err.stack,
    url: req.url,
    method: req.method,
    ip: req.ip,
    userAgent: req.get('User-Agent')
  });

  // Mongoose bad ObjectId
  if (err.name === 'CastError') {
    const message = 'Resource not found';
    error = { message, statusCode: 404 } as AppError;
  }

  // Mongoose duplicate key
  if (err.name === 'MongoError' && (err as any).code === 11000) {
    const message = 'Duplicate field value entered';
    error = { message, statusCode: 400 } as AppError;
  }

  // Mongoose validation error
  if (err.name === 'ValidationError') {
    const message = Object.values((err as any).errors).map((val: any) => val.message).join(', ');
    error = { message, statusCode: 400 } as AppError;
  }

  // JWT errors
  if (err.name === 'JsonWebTokenError') {
    const message = 'Invalid token';
    error = { message, statusCode: 401 } as AppError;
  }

  if (err.name === 'TokenExpiredError') {
    const message = 'Token expired';
    error = { message, statusCode: 401 } as AppError;
  }

  // Supabase errors
  if (err.message?.includes('JWT')) {
    const message = 'Invalid authentication token';
    error = { message, statusCode: 401 } as AppError;
  }

  // Get language preference
  const language = (req as any).language || 'en';

  res.status(error.statusCode || 500).json({
    success: false,
    message: {
      en: error.message || 'Internal Server Error',
      bn: getBengaliMessage(error.message || 'Internal Server Error')
    },
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
};

const getBengaliMessage = (englishMessage: string): string => {
  const translations: { [key: string]: string } = {
    'Resource not found': 'রিসোর্স পাওয়া যায়নি',
    'Duplicate field value entered': 'ডুপ্লিকেট ফিল্ড মান প্রবেশ করা হয়েছে',
    'Invalid token': 'অবৈধ টোকেন',
    'Token expired': 'টোকেনের মেয়াদ শেষ',
    'Invalid authentication token': 'অবৈধ প্রমাণীকরণ টোকেন',
    'Internal Server Error': 'অভ্যন্তরীণ সার্ভার ত্রুটি',
    'Too many requests': 'অত্যধিক অনুরোধ',
    'Unauthorized': 'অননুমোদিত',
    'Forbidden': 'নিষিদ্ধ',
    'Not found': 'পাওয়া যায়নি',
    'Bad request': 'খারাপ অনুরোধ',
    'Validation error': 'যাচাইকরণ ত্রুটি',
    'Payment failed': 'পেমেন্ট ব্যর্থ',
    'AI generation failed': 'এআই জেনারেশন ব্যর্থ',
    'GitHub integration failed': 'গিটহাব ইন্টিগ্রেশন ব্যর্থ',
    'Vercel deployment failed': 'ভার্সেল ডেপ্লয়মেন্ট ব্যর্থ'
  };

  return translations[englishMessage] || englishMessage;
};