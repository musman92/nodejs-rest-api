const request = require('supertest');
const app = require('../app');

describe('User API', () => {
  let createdUserId;

  // POST /api/v1/users
  describe('POST /api/v1/users', () => {
    it('should create a new user with valid data', async () => {
      const res = await request(app).post('/api/v1/users').send({
        name: 'Usman Nadeem',
        email: 'usman@usmannadeem.com',
        password: 'securepass123',
      });
      expect(res.statusCode).toBe(201);
      expect(res.body.status).toBe('success');
      expect(res.body.data).toHaveProperty('id');
      createdUserId = res.body.data.id;
    });

    it('should return 400 for invalid email', async () => {
      const res = await request(app).post('/api/v1/users').send({
        name: 'Test User',
        email: 'not-an-email',
        password: 'securepass123',
      });
      expect(res.statusCode).toBe(400);
      expect(res.body.status).toBe('error');
    });

    it('should return 400 for short password', async () => {
      const res = await request(app).post('/api/v1/users').send({
        name: 'Test User',
        email: 'test@example.com',
        password: '123',
      });
      expect(res.statusCode).toBe(400);
    });
  });

  // GET /health
  describe('GET /health', () => {
    it('should return 200 with ok status', async () => {
      const res = await request(app).get('/health');
      expect(res.statusCode).toBe(200);
      expect(res.body.status).toBe('ok');
    });
  });

  // 404
  describe('Unknown routes', () => {
    it('should return 404 for unknown routes', async () => {
      const res = await request(app).get('/api/v1/unknown');
      expect(res.statusCode).toBe(404);
    });
  });
});
