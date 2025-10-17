import { Response } from 'express';
import { LanguageRequest } from '../middleware/languageMiddleware';

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message: {
    en: string;
    bn: string;
  };
  error?: string;
  pagination?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export class ResponseHelper {
  static success<T>(
    res: Response,
    data: T,
    message: { en: string; bn: string },
    statusCode: number = 200,
    pagination?: any
  ) {
    const response: ApiResponse<T> = {
      success: true,
      data,
      message
    };

    if (pagination) {
      response.pagination = pagination;
    }

    return res.status(statusCode).json(response);
  }

  static error(
    res: Response,
    message: { en: string; bn: string },
    statusCode: number = 500,
    error?: string
  ) {
    const response: ApiResponse = {
      success: false,
      message,
      error
    };

    return res.status(statusCode).json(response);
  }

  static validationError(
    res: Response,
    message: { en: string; bn: string },
    error?: string
  ) {
    return this.error(res, message, 400, error);
  }

  static notFound(
    res: Response,
    message: { en: string; bn: string }
  ) {
    return this.error(res, message, 404);
  }

  static unauthorized(
    res: Response,
    message: { en: string; bn: string }
  ) {
    return this.error(res, message, 401);
  }

  static forbidden(
    res: Response,
    message: { en: string; bn: string }
  ) {
    return this.error(res, message, 403);
  }

  static tooManyRequests(
    res: Response,
    message: { en: string; bn: string }
  ) {
    return this.error(res, message, 429);
  }

  static internalError(
    res: Response,
    message: { en: string; bn: string },
    error?: string
  ) {
    return this.error(res, message, 500, error);
  }
}

// Helper function to get bilingual message based on language preference
export const getBilingualMessage = (
  req: LanguageRequest,
  enMessage: string,
  bnMessage: string
): { en: string; bn: string } => ({
  en: enMessage,
  bn: bnMessage
});

// Common bilingual messages
export const commonMessages = {
  success: {
    en: 'Operation completed successfully',
    bn: 'অপারেশন সফলভাবে সম্পন্ন হয়েছে'
  },
  error: {
    en: 'An error occurred',
    bn: 'একটি ত্রুটি ঘটেছে'
  },
  notFound: {
    en: 'Resource not found',
    bn: 'রিসোর্স পাওয়া যায়নি'
  },
  unauthorized: {
    en: 'Unauthorized access',
    bn: 'অননুমোদিত অ্যাক্সেস'
  },
  forbidden: {
    en: 'Access forbidden',
    bn: 'অ্যাক্সেস নিষিদ্ধ'
  },
  validationError: {
    en: 'Validation error',
    bn: 'যাচাইকরণ ত্রুটি'
  },
  internalError: {
    en: 'Internal server error',
    bn: 'অভ্যন্তরীণ সার্ভার ত্রুটি'
  }
};