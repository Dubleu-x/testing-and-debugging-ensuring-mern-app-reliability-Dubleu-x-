const mongoose = require('mongoose');

const bugSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true,
    maxlength: [100, 'Title cannot exceed 100 characters']
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
    trim: true
  },
  status: {
    type: String,
    enum: ['open', 'in-progress', 'resolved', 'closed'],
    default: 'open'
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high', 'critical'],
    default: 'medium'
  },
  stepsToReproduce: [{
    type: String,
    trim: true
  }],
  expectedBehavior: {
    type: String,
    trim: true
  },
  actualBehavior: {
    type: String,
    trim: true
  },
  reporter: {
    type: String,
    required: true,
    trim: true
  },
  assignee: {
    type: String,
    trim: true
  },
  dueDate: {
    type: Date
  }
}, {
  timestamps: true
});

// Custom validation
bugSchema.path('stepsToReproduce').validate(function(steps) {
  return steps.length > 0;
}, 'At least one step to reproduce is required');

module.exports = mongoose.model('Bug', bugSchema);