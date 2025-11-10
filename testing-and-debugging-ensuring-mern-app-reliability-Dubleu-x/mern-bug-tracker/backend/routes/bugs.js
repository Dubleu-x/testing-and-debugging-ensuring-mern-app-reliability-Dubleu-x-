const express = require('express');
const router = express.Router();
const Bug = require('../models/Bug');

// GET /api/bugs - Get all bugs with filtering and pagination
router.get('/', async (req, res, next) => {
  try {
    const { status, priority, page = 1, limit = 10 } = req.query;
    
    const filter = {};
    if (status) filter.status = status;
    if (priority) filter.priority = priority;
    
    const bugs = await Bug.find(filter)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });
    
    const total = await Bug.countDocuments(filter);
    
    res.json({
      bugs,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    next(error);
  }
});

// GET /api/bugs/:id - Get single bug
router.get('/:id', async (req, res, next) => {
  try {
    const bug = await Bug.findById(req.params.id);
    if (!bug) {
      return res.status(404).json({ message: 'Bug not found' });
    }
    res.json(bug);
  } catch (error) {
    next(error);
  }
});

// POST /api/bugs - Create new bug
router.post('/', async (req, res, next) => {
  try {
    const bugData = {
      ...req.body,
      // Intentional bug for testing - uncomment to test error handling
      // title: undefined
    };
    
    const bug = new Bug(bugData);
    const savedBug = await bug.save();
    res.status(201).json(savedBug);
  } catch (error) {
    next(error);
  }
});

// PUT /api/bugs/:id - Update bug
router.put('/:id', async (req, res, next) => {
  try {
    const bug = await Bug.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!bug) {
      return res.status(404).json({ message: 'Bug not found' });
    }
    
    res.json(bug);
  } catch (error) {
    next(error);
  }
});

// DELETE /api/bugs/:id - Delete bug
router.delete('/:id', async (req, res, next) => {
  try {
    const bug = await Bug.findByIdAndDelete(req.params.id);
    
    if (!bug) {
      return res.status(404).json({ message: 'Bug not found' });
    }
    
    res.json({ message: 'Bug deleted successfully' });
  } catch (error) {
    next(error);
  }
});

module.exports = router;