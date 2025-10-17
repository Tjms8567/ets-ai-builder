# eT'sAi Backend Deployment Guide

## 🚀 Quick Start

1. **Clone and Install**
```bash
git clone <repository-url>
cd etsai-backend
npm install
```

2. **Environment Setup**
```bash
cp .env.example .env
# Edit .env with your actual values
```

3. **Database Setup**
- Create a Supabase project
- Run the SQL schema from `database/schema.sql` in Supabase SQL editor

4. **Deploy**
```bash
npm run build
npm start
```

## 📋 Environment Variables Required

### Essential (Required)
- `SUPABASE_URL` - Your Supabase project URL
- `SUPABASE_ANON_KEY` - Your Supabase anonymous key
- `JWT_SECRET` - Secret key for JWT tokens
- `OPENAI_API_KEY` - OpenAI API key for AI generation

### GitHub Integration
- `GITHUB_TOKEN` - GitHub personal access token

### Vercel Deployment
- `VERCEL_TOKEN` - Vercel API token

### Payments
- `STRIPE_SECRET_KEY` - Stripe secret key (for USD payments)
- `STRIPE_WEBHOOK_SECRET` - Stripe webhook secret
- `SSL_COMMERZ_STORE_ID` - SSL Commerz store ID (for BDT payments)
- `SSL_COMMERZ_STORE_PASS` - SSL Commerz store password

### Optional
- `PORT` - Server port (default: 3000)
- `NODE_ENV` - Environment (development/production)
- `FRONTEND_URL` - Frontend URL for redirects
- `RATE_LIMIT_WINDOW_MS` - Rate limit window (default: 900000)
- `RATE_LIMIT_MAX_REQUESTS` - Max requests per window (default: 100)

## 🗄️ Database Schema

The backend uses the following Supabase tables:

1. **users** - User accounts and subscription info
2. **projects** - Generated website projects
3. **ai_usage** - AI usage tracking for billing
4. **payment_transactions** - Payment history

Run `database/schema.sql` in your Supabase SQL editor to create these tables.

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/oauth/google` - Google OAuth
- `GET /api/auth/me` - Get user profile

### AI Generation
- `POST /api/generate` - Generate website code
- `GET /api/generate/projects` - List user projects
- `POST /api/generate/regenerate` - Regenerate code

### GitHub Integration
- `POST /api/github/create-repo` - Create repository
- `GET /api/github/repos` - List repositories
- `DELETE /api/github/repos/:id` - Delete repository

### Vercel Deployment
- `POST /api/deploy` - Deploy to Vercel
- `GET /api/deploy/projects` - List deployments
- `GET /api/deploy/projects/:id/status` - Check status

### Payments
- `GET /api/payments/pricing` - Get pricing info
- `POST /api/payments/subscribe` - Create payment session
- `POST /api/payments/stripe-webhook` - Stripe webhook
- `POST /api/payments/ssl-callback` - SSL Commerz callback

### Health
- `GET /api/health` - Basic health check
- `GET /api/health/detailed` - Detailed health check

## 🌐 Bilingual Support

The API supports both English and Bengali:

- Set language via query parameter: `?lang=bn`
- Set via Accept-Language header
- All responses include both languages
- User language preference stored in database

## 🛡️ Security Features

- **Rate Limiting**: Different limits for different endpoints
- **CORS**: Configured for frontend domains
- **Helmet**: Security headers
- **Input Validation**: Joi schema validation
- **JWT Authentication**: Secure token-based auth
- **Environment Variables**: Sensitive data protection

## 📊 Rate Limits

- **General API**: 100 requests/15 minutes
- **Authentication**: 10 requests/15 minutes
- **AI Generation**: 5 requests/hour
- **Payments**: 5 requests/15 minutes
- **Integrations**: 20 requests/15 minutes

## 🧪 Testing

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run with coverage
npm test -- --coverage
```

## 📝 Logging

- **Error logs**: `logs/error.log`
- **Combined logs**: `logs/combined.log`
- **Console output**: Development mode
- **Structured logging**: JSON format in production

## 🚀 Production Deployment

1. **Build the project**
```bash
npm run build
```

2. **Set production environment variables**
```bash
export NODE_ENV=production
export PORT=3000
# ... other variables
```

3. **Start the server**
```bash
npm start
```

4. **Use PM2 for process management** (optional)
```bash
npm install -g pm2
pm2 start dist/index.js --name "etsai-backend"
pm2 save
pm2 startup
```

## 🔍 Monitoring

- Health check endpoint: `GET /api/health/detailed`
- Logs monitoring via Winston
- Error tracking and reporting
- Usage analytics via database

## 🆘 Troubleshooting

### Common Issues

1. **Database Connection Error**
   - Check Supabase URL and key
   - Verify database schema is created

2. **AI Generation Fails**
   - Check OpenAI API key
   - Verify usage limits

3. **GitHub Integration Fails**
   - Check GitHub token permissions
   - Verify repository access

4. **Payment Issues**
   - Check Stripe/SSL Commerz credentials
   - Verify webhook URLs

5. **Rate Limit Exceeded**
   - Check rate limit configuration
   - Implement client-side retry logic

### Debug Mode

Set `NODE_ENV=development` for detailed error messages and console logging.

## 📞 Support

For technical support:
- Check logs in `logs/` directory
- Review error messages in API responses
- Contact development team with specific error details

## 🔄 Updates

To update the backend:

1. Pull latest changes
2. Run `npm install` for new dependencies
3. Update environment variables if needed
4. Run database migrations if schema changed
5. Restart the server

---

**Note**: This backend is designed to work with the eT'sAi frontend. Make sure to configure the frontend URL in the environment variables for proper CORS and redirect handling.