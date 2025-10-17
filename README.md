# eT'sAi Backend

A comprehensive Node.js/Express backend for eT'sAi no-code website builder with TypeScript, Supabase, GitHub API, Vercel, AI APIs, and payment integrations.

## Features

- 🔐 **Authentication**: JWT-based auth with Supabase integration
- 🤖 **AI Code Generation**: OpenAI GPT-3.5/GPT-4 powered website generation
- 🐙 **GitHub Integration**: Automatic repository creation and code commits
- 🚀 **Vercel Deployment**: One-click deployment to Vercel
- 💳 **Bilingual Payments**: Stripe (USD) and SSL Commerz (BDT) support
- 🌐 **Bilingual Support**: English and Bengali language support
- 📊 **Usage Tracking**: AI usage limits and monitoring
- 🛡️ **Security**: Rate limiting, CORS, helmet, input validation
- 📝 **Logging**: Winston-based structured logging
- 🧪 **Testing**: Jest test suite with comprehensive coverage

## Tech Stack

- **Runtime**: Node.js with TypeScript
- **Framework**: Express.js
- **Database**: Supabase (PostgreSQL)
- **Authentication**: JWT + Supabase Auth
- **AI**: OpenAI GPT-3.5/GPT-4
- **GitHub**: Octokit
- **Deployment**: Vercel
- **Payments**: Stripe + SSL Commerz
- **Logging**: Winston
- **Testing**: Jest + Supertest

## Prerequisites

- Node.js 18+ 
- npm or yarn
- Supabase account
- GitHub account with personal access token
- Vercel account
- OpenAI API key
- Stripe account (for USD payments)
- SSL Commerz account (for BDT payments)

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd etsai-backend
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file:
```bash
cp .env.example .env
```

4. Configure environment variables in `.env`:
```env
# Server Configuration
PORT=3000
NODE_ENV=development

# Supabase
SUPABASE_URL=your_supabase_project_url
SUPABASE_ANON_KEY=your_supabase_anon_key

# GitHub
GITHUB_TOKEN=your_github_personal_access_token

# Vercel 
VERCEL_TOKEN=your_vercel_api_token

# AI APIs
OPENAI_API_KEY=your_openai_api_key

# Payments
STRIPE_SECRET_KEY=your_stripe_secret_key
STRIPE_WEBHOOK_SECRET=your_stripe_webhook_secret
SSL_COMMERZ_STORE_ID=your_ssl_commerz_store_id
SSL_COMMERZ_STORE_PASS=your_ssl_commerz_store_password
SSL_COMMERZ_SANDBOX=true

# JWT
JWT_SECRET=your_jwt_secret_key

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

5. Set up the database:
```bash
# Run the SQL schema in your Supabase SQL editor
# See database/schema.sql
```

## Development

Start the development server:
```bash
npm run dev
```

The server will start on `http://localhost:3000`

## Building

Build the project:
```bash
npm run build
```

Start production server:
```bash
npm start
```

## Testing

Run tests:
```bash
npm test
```

Run tests in watch mode:
```bash
npm run test:watch
```

## API Endpoints

### Authentication
- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/oauth/google` - Google OAuth login
- `GET /api/auth/me` - Get current user profile

### AI Generation
- `POST /api/generate` - Generate website code
- `GET /api/generate/projects` - Get user projects
- `GET /api/generate/projects/:id` - Get specific project
- `POST /api/generate/regenerate` - Regenerate project code

### GitHub Integration
- `POST /api/github/create-repo` - Create GitHub repository
- `GET /api/github/repos` - Get user repositories
- `DELETE /api/github/repos/:projectId` - Delete repository

### Vercel Deployment
- `POST /api/deploy` - Deploy project to Vercel
- `GET /api/deploy/projects` - Get deployed projects
- `GET /api/deploy/projects/:id/status` - Get deployment status
- `DELETE /api/deploy/projects/:id` - Remove deployment

### Payments
- `GET /api/payments/pricing` - Get pricing information
- `POST /api/payments/subscribe` - Create payment session
- `POST /api/payments/stripe-webhook` - Stripe webhook
- `POST /api/payments/ssl-callback` - SSL Commerz callback

### Health
- `GET /api/health` - Basic health check
- `GET /api/health/detailed` - Detailed health check

## Database Schema

The application uses the following main tables:

- **users**: User accounts and subscription information
- **projects**: Generated website projects
- **ai_usage**: AI usage tracking and billing
- **payment_transactions**: Payment history and records

See `database/schema.sql` for the complete schema.

## Bilingual Support

The API supports both English and Bengali languages. Language preference can be set via:
- Query parameter: `?lang=bn`
- Accept-Language header
- User profile setting

All responses include both English and Bengali messages.

## Rate Limiting

The API implements rate limiting:
- 100 requests per 15 minutes per IP (configurable)
- Different limits for different endpoints
- Bilingual error messages for rate limit exceeded

## Error Handling

Comprehensive error handling with:
- Validation errors
- Authentication errors
- Business logic errors
- External service errors
- Bilingual error messages
- Structured error responses

## Logging

Structured logging with Winston:
- Error logs: `logs/error.log`
- Combined logs: `logs/combined.log`
- Console output in development
- JSON format in production

## Security

Security measures include:
- Helmet for security headers
- CORS configuration
- Rate limiting
- Input validation with Joi
- JWT token authentication
- Environment variable protection

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new features
5. Ensure all tests pass
6. Submit a pull request

## License

MIT License - see LICENSE file for details

## Support

For support and questions:
- Email: support@etsai.com
- Documentation: [docs.etsai.com](https://docs.etsai.com)
- Issues: GitHub Issues