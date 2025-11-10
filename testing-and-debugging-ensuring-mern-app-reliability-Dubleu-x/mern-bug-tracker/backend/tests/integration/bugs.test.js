const request = require('supertest');
const app = require('../../server');
const Bug = require('../../models/Bug');

describe('Bugs API Integration Tests', () => {
  let testBug;

  beforeEach(async () => {
    testBug = await Bug.create({
      title: 'Integration Test Bug',
      description: 'This is for integration testing',
      reporter: 'Test User',
      priority: 'high'
    });
  });

  describe('GET /api/bugs', () => {
    it('should fetch all bugs', async () => {
      const res = await request(app)
        .get('/api/bugs')
        .expect(200);

      expect(res.body.bugs).toHaveLength(1);
      expect(res.body.bugs[0].title).toBe('Integration Test Bug');
    });

    it('should filter bugs by status', async () => {
      const res = await request(app)
        .get('/api/bugs?status=open')
        .expect(200);

      expect(res.body.bugs[0].status).toBe('open');
    });
  });

  describe('POST /api/bugs', () => {
    it('should create a new bug', async () => {
      const newBug = {
        title: 'New Test Bug',
        description: 'New bug description',
        reporter: 'New User',
        stepsToReproduce: ['Step 1', 'Step 2']
      };

      const res = await request(app)
        .post('/api/bugs')
        .send(newBug)
        .expect(201);

      expect(res.body.title).toBe('New Test Bug');
      expect(res.body.stepsToReproduce).toHaveLength(2);
    });

    it('should return 400 for invalid bug data', async () => {
      const invalidBug = {
        description: 'Missing title'
      };

      const res = await request(app)
        .post('/api/bugs')
        .send(invalidBug)
        .expect(400);

      expect(res.body.message).toContain('Title is required');
    });
  });

  describe('PUT /api/bugs/:id', () => {
    it('should update an existing bug', async () => {
      const updates = {
        status: 'in-progress',
        assignee: 'Developer'
      };

      const res = await request(app)
        .put(`/api/bugs/${testBug._id}`)
        .send(updates)
        .expect(200);

      expect(res.body.status).toBe('in-progress');
      expect(res.body.assignee).toBe('Developer');
    });

    it('should return 404 for non-existent bug', async () => {
      const res = await request(app)
        .put('/api/bugs/507f1f77bcf86cd799439011')
        .send({ status: 'resolved' })
        .expect(404);

      expect(res.body.message).toBe('Bug not found');
    });
  });

  describe('DELETE /api/bugs/:id', () => {
    it('should delete a bug', async () => {
      await request(app)
        .delete(`/api/bugs/${testBug._id}`)
        .expect(200);

      // Verify deletion
      const deletedBug = await Bug.findById(testBug._id);
      expect(deletedBug).toBeNull();
    });
  });
});