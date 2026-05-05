const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  description: {
    type: String
  },
  deadline: {
    type: Date
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  members: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  performanceStatus: {
    type: String,
    enum: ['On Track', 'At Risk', 'Delayed'],
    default: 'On Track'
  }
}, { timestamps: true });


const Project = mongoose.model('Project', projectSchema);
module.exports = Project;
