import { Request, Response, NextFunction } from 'express';

export interface LanguageRequest extends Request {
  language?: string;
}

export const languageMiddleware = (
  req: LanguageRequest,
  res: Response,
  next: NextFunction
) => {
  // Check for language in query parameter, header, or default to English
  const language = req.query.lang as string || 
                   req.headers['accept-language']?.split(',')[0]?.split('-')[0] || 
                   'en';
  
  // Validate language (only support English and Bengali for now)
  req.language = ['en', 'bn'].includes(language) ? language : 'en';
  
  next();
};