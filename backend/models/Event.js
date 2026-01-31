import mongoose from 'mongoose';

/**
 * Event Schema
 * Stores past wedding events with images and details
 */
const eventSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true,
    maxlength: 1000
  },
  eventDate: {
    type: Date,
    required: true
  },
  images: [{
    filename: String,
    path: String,
    uploadedAt: {
      type: Date,
      default: Date.now
    }
  }],
  isFeatured: {
    type: Boolean,
    default: false
  },
  isPublished: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Update timestamp on modification
eventSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

// Index for featured events
eventSchema.index({ isFeatured: 1, isPublished: 1 });

export default mongoose.model('Event', eventSchema);
