// backend/models/Task.js
const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId, // Reference to the User model
    required: true,
    ref: 'User',
  },
  title: {
    type: String,
    required: true,
  },
   description: { 
    type: String,
    default: '',
  },
  priority: {
    type: String,
    required: true,
    enum: ['High', 'Medium', 'Low'], // Only allows these values
    default: 'Medium',
  },
  status: {
    type: String,
    required: true,
    enum: ['To Do', 'In Progress', 'Done'],
    default: 'To Do',
  },
  deadline: {
    type: Date,
  },
  project: { // <-- ADD THIS FIELD
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Project',
    required: false, // A task doesn't have to belong to a project
  },
}, {
  timestamps: true, // Adds createdAt and updatedAt fields
});

// Check if the model is already compiled before compiling it
module.exports = mongoose.models.Task || mongoose.model('Task', taskSchema);