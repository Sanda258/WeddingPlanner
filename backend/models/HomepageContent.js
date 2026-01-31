import mongoose from 'mongoose';

/**
 * Homepage Content Schema
 * Stores editable content for the homepage sections
 */
const homepageContentSchema = new mongoose.Schema({
  section: {
    type: String,
    required: true,
    unique: true,
    enum: ['hero', 'vision', 'mission', 'contact']
  },
  title: {
    type: String,
    trim: true
  },
  content: {
    type: String,
    required: true
  },
  additionalData: {
    type: mongoose.Schema.Types.Mixed
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Update timestamp on modification
homepageContentSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

export default mongoose.model('HomepageContent', homepageContentSchema);
