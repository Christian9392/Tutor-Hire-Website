import request from 'supertest';
import express from 'express';
import { AppDataSource } from '../data-source';
import userRoutes from '../routes/user.routes';
import courseRoutes from '../routes/course.routes';
import applicationRoutes from '../routes/application.routes';

const app = express();
app.use(express.json());
app.use('/api/user', userRoutes);
app.use('/api/course', courseRoutes); 
app.use('/api/application', applicationRoutes);

describe('API Endpoints', () => {
    beforeAll(async () => {
        await AppDataSource.initialize();
    });

    afterAll(async () => {
        await AppDataSource.destroy();
    });

    describe('User endpoints', () => {
        it('GET /api/user should return all users', async () => {
            const res = await request(app).get('/api/user');
            expect(res.status).toBe(200);
            expect(Array.isArray(res.body)).toBeTruthy();
        });

        it('GET /api/user/:id should return user role and status', async () => {
            const res = await request(app).get('/api/user/1');
            expect(res.status).toBe(200);
            expect(res.body).toHaveProperty('userRole');
            expect(res.body).toHaveProperty('is_blocked');
        });
    });

    describe('Course endpoints', () => {
        it('GET /api/course should return all courses', async () => {
            const res = await request(app).get('/api/course');
            expect(res.status).toBe(200);
            expect(Array.isArray(res.body)).toBeTruthy();
        });
    });

    describe('Application endpoints', () => {
        it('GET /api/application should return all applications with relations', async () => {
            const res = await request(app).get('/api/application');
            expect(res.status).toBe(200);
            expect(Array.isArray(res.body)).toBeTruthy();
            expect(res.body[0]).toHaveProperty('candidate');
            expect(res.body[0]).toHaveProperty('course');
        });

        it('POST /api/application/create should create new application', async () => {
            const mockApplication = {
                user_id: 1,
                selectedCourse: 'COSC2924',
                selectedRole: 'TUTOR',
                availability: 'full-time',
                skills: 'JavaScript, TypeScript'
            };

            const res = await request(app)
                .post('/api/application/create')
                .send(mockApplication);
                
            expect(res.status).toBe(201);
            expect(res.body).toHaveProperty('application_id');
        });

        it('GET /api/application/candidate/:id should return candidate applications', async () => {
            const res = await request(app).get('/api/application/candidate/1');
            expect(res.status).toBe(200);
            expect(Array.isArray(res.body)).toBeTruthy();
            expect(res.body[0]).toHaveProperty('role_type');
            expect(res.body[0]).toHaveProperty('skills');
        });
    });
});