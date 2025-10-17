import request from 'supertest';
import app from '../index';

describe('Generate Routes', () => {
  const mockToken = 'mock-jwt-token';

  describe('POST /api/generate', () => {
    it('should generate code with valid data', async () => {
      const generationData = {
        businessType: 'E-commerce',
        features: ['shopping-cart', 'user-auth', 'payment'],
        language: 'en',
        currency: 'USD',
        additionalRequirements: 'Modern design with dark mode'
      };

      const response = await request(app)
        .post('/api/generate')
        .set('Authorization', `Bearer ${mockToken}`)
        .send(generationData)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.generatedCode).toBeDefined();
      expect(response.body.data.tokensUsed).toBeDefined();
    });

    it('should return validation error for missing required fields', async () => {
      const generationData = {
        businessType: 'E-commerce'
        // Missing other required fields
      };

      const response = await request(app)
        .post('/api/generate')
        .set('Authorization', `Bearer ${mockToken}`)
        .send(generationData)
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.message.en).toContain('Validation error');
    });

    it('should return error for invalid language', async () => {
      const generationData = {
        businessType: 'E-commerce',
        features: ['shopping-cart'],
        language: 'invalid',
        currency: 'USD'
      };

      const response = await request(app)
        .post('/api/generate')
        .set('Authorization', `Bearer ${mockToken}`)
        .send(generationData)
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.message.en).toContain('Validation error');
    });
  });

  describe('GET /api/generate/projects', () => {
    it('should return user projects', async () => {
      const response = await request(app)
        .get('/api/generate/projects')
        .set('Authorization', `Bearer ${mockToken}`)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.projects).toBeDefined();
    });

    it('should return error without authentication', async () => {
      const response = await request(app)
        .get('/api/generate/projects')
        .expect(401);

      expect(response.body.success).toBe(false);
    });
  });
});