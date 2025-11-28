const mongoose = require('mongoose');

const IncidentSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: false },
  title: { type: String, required: true },
  description: { type: String, required: true },
  category: {
    type: String,
    enum: ['theft', 'assault', 'vandalism', 'harassment', 'accident', 'other'],
    default: 'other'
  },
  location: {
    address: String,
    latitude: Number,
    longitude: Number
  },
  status: {
    type: String,
    enum: ['pending', 'investigating', 'resolved', 'closed', 'flagged'],
    default: 'pending'
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high', 'critical'],
    default: 'medium'
  },
  assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  files: [{
    url: String,
    filename: String,
    mimetype: String,
    size: Number
  }],
  comments: [{
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    text: String,
    createdAt: { type: Date, default: Date.now }
  }],
  upvotes: { type: Number, default: 0 },
  upvotedBy: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  followers: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  statusHistory: [{
    status: String,
    changedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    changedAt: { type: Date, default: Date.now },
    comment: String
  }],
  moderationScore: {
    overallScore: Number,
    flagged: Boolean,
    reasons: [String]
  },
  views: { type: Number, default: 0 },
  resolved: { type: Boolean, default: false },
  resolutionComment: String,
  resolvedAt: Date,
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
}, {
  timestamps: true
});

// Indexes for better performance
IncidentSchema.index({ user: 1, createdAt: -1 });
IncidentSchema.index({ status: 1 });
IncidentSchema.index({ category: 1 });
IncidentSchema.index({ 'location.latitude': 1, 'location.longitude': 1 });

module.exports = mongoose.model('Incident', IncidentSchema);
