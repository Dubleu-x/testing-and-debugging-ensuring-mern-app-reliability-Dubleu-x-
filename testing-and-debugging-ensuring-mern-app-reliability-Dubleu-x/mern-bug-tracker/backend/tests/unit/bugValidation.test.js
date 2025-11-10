const Bug = require('../../models/Bug');

describe('Bug Model Validation', () => {
  it('should validate a bug with required fields', async () => {
    const validBug = {
      title: 'Test Bug',
      description: 'This is a test bug description',
      reporter: 'John Doe'
    };

    const bug = new Bug(validBug);
    await expect(bug.validate()).resolves.toBeUndefined();
  });

  it('should reject a bug without title', async () => {
    const invalidBug = {
      description: 'This is a test bug description',
      reporter: 'John Doe'
    };

    const bug = new Bug(invalidBug);
    await expect(bug.validate()).rejects.toThrow('Title is required');
  });

  it('should reject a bug with title exceeding max length', async () => {
    const invalidBug = {
      title: 'A'.repeat(101),
      description: 'This is a test bug description',
      reporter: 'John Doe'
    };

    const bug = new Bug(invalidBug);
    await expect(bug.validate()).rejects.toThrow('Title cannot exceed 100 characters');
  });

  it('should set default status to "open"', () => {
    const bug = new Bug({
      title: 'Test Bug',
      description: 'Test description',
      reporter: 'John Doe'
    });

    expect(bug.status).toBe('open');
  });
});