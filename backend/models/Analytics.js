const mongoose = require('mongoose');

const analyticsSchema = new mongoose.Schema({
  ip: {
    type: String,
    required: true
  },
  userAgent: {
    type: String,
    required: true
  },
  page: {
    type: String,
    required: true
  },
  timestamp: {
    type: Date,
    default: Date.now
  },
  sessionId: {
    type: String,
    default: null
  },
  referrer: {
    type: String,
    default: null
  },
  country: {
    type: String,
    default: null
  },
  city: {
    type: String,
    default: null
  }
});

// Index for faster queries
analyticsSchema.index({ timestamp: -1 });
analyticsSchema.index({ ip: 1 });
analyticsSchema.index({ page: 1 });

module.exports = mongoose.model('Analytics', analyticsSchema);
