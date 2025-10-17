import Joi from 'joi';

// Common validation schemas
export const commonSchemas = {
  uuid: Joi.string().uuid().required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).max(128).required(),
  language: Joi.string().valid('en', 'bn').default('en'),
  currency: Joi.string().valid('USD', 'BDT').default('USD'),
  plan: Joi.string().valid('free', 'basic', 'pro').default('free'),
  pagination: Joi.object({
    page: Joi.number().integer().min(1).default(1),
    limit: Joi.number().integer().min(1).max(100).default(10)
  })
};

// Validation middleware factory
export const validate = (schema: Joi.ObjectSchema) => {
  return (req: any, res: any, next: any) => {
    const { error, value } = schema.validate(req.body);
    if (error) {
      return res.status(400).json({
        success: false,
        message: {
          en: 'Validation error: ' + error.details[0].message,
          bn: 'যাচাইকরণ ত্রুটি: ' + error.details[0].message
        }
      });
    }
    req.body = value;
    next();
  };
};

// Query validation middleware
export const validateQuery = (schema: Joi.ObjectSchema) => {
  return (req: any, res: any, next: any) => {
    const { error, value } = schema.validate(req.query);
    if (error) {
      return res.status(400).json({
        success: false,
        message: {
          en: 'Query validation error: ' + error.details[0].message,
          bn: 'কোয়েরি যাচাইকরণ ত্রুটি: ' + error.details[0].message
        }
      });
    }
    req.query = value;
    next();
  };
};