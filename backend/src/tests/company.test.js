import request from 'supertest';
import express from 'express';
import companyRoutes from '../routes/companyRoutes.js';
import { authenticate } from '../middleware/auth.js';
import { handleError } from '../utils/errors.js';

// Mock authenticate middleware for testing
jest.mock('../middleware/auth.js', () => ({
  authenticate: (req, res, next) => {
    req.user = { id: 1, email: 'test@example.com' };
    next();
  },
}));

const app = express();
app.use(express.json());
app.use('/api/company', companyRoutes);
app.use(handleError);

describe('Company API Tests', () => {
  describe('POST /api/company/register', () => {
    it('should create a company profile', async () => {
      const companyData = {
        company_name: 'Test Company',
        address: '123 Test Street',
        city: 'Test City',
        state: 'Test State',
        country: 'India',
        postal_code: '123456',
        industry: 'Technology',
      };

      const response = await request(app)
        .post('/api/company/register')
        .send(companyData)
        .expect(201);

      expect(response.body.success).toBe(true);
      expect(response.body.data).toHaveProperty('company_name');
    });

    it('should reject incomplete data', async () => {
      const companyData = {
        company_name: 'Test Company',
        // Missing required fields
      };

      const response = await request(app)
        .post('/api/company/register')
        .send(companyData)
        .expect(400);

      expect(response.body.success).toBe(false);
    });
  });

  describe('GET /api/company/profile', () => {
    it('should fetch company profile', async () => {
      const response = await request(app)
        .get('/api/company/profile')
        .expect(200);

      expect(response.body.success).toBe(true);
    });
  });
});

