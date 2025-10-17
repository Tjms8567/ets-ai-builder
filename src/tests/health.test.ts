import request from 'supertest';
import app from '../index';

describe('Health Routes', () => {
  describe('GET /api/health', () => {
    it('should return basic health status', async () => {
      const response = await request(app)
        .get('/api/health')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.message.en).toBe('Server is healthy');
      expect(response.body.timestamp).toBeDefined();
      expect(response.body.uptime).toBeDefined();
    });
  });

  describe('GET /api/health/detailed', () => {
    it('should return detailed health status', async () => {
      const response = await request(app)
        .get('/api/health/detailed')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.services).toBeDefined();
      expect(response.body.services.database).toBeDefined();
      expect(response.body.services.github).toBeDefined();
      expect(response.body.services.vercel).toBeDefined();
      expect(response.body.services.openai).toBeDefined();
      expect(response.body.services.stripe).toBeDefined();
    });
  });
});