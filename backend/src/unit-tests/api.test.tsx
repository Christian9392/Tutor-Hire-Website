const request = require('supertest');
const app = require('../app'); // adjust path based on your app entry point

describe('API Endpoints', () => {
    // Test 1: Verify successful GET request to main endpoint
    test('GET / should return 200 status code', async () => {
        const response = await request(app).get('/');
        expect(response.statusCode).toBe(200);
    });

    // Test 2: Test authentication endpoint with valid credentials
    test('POST /auth/login with valid credentials', async () => {
        const validUser = {
            username: 'testuser',
            password: 'Testuser123'
        };
        const response = await request(app)
            .post('/auth/login')
            .send(validUser);
        expect(response.statusCode).toBe(200);
        expect(response.body).toHaveProperty('token');
    });

    // Test 3: Test authentication endpoint with invalid credentials
    test('POST /auth/login with invalid credentials', async () => {
        const invalidUser = {
            username: 'wronguser',
            password: 'Wrongpass'
        };
        const response = await request(app)
            .post('/auth/login')
            .send(invalidUser);
        expect(response.statusCode).toBe(401);
    });

    // Test 4: Test protected route without authentication
    test('GET /protected without auth token should return 401', async () => {
        const response = await request(app).get('/protected');
        expect(response.statusCode).toBe(401);
    });

    // Test 5: Test data validation for user registration
    test('POST /auth/register with invalid data', async () => {
        const invalidData = {
            username: '',
            password: '123' // too short
        };
        const response = await request(app)
            .post('/auth/register')
            .send(invalidData);
        expect(response.statusCode).toBe(400);
    });

    // Test 6: Test error handling for non-existent route
    test('GET /nonexistent should return 404', async () => {
        const response = await request(app).get('/nonexistent');
        expect(response.statusCode).toBe(404);
    });
});