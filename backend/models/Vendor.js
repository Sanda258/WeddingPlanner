import mongoose from 'mongoose';

/**
 * Vendor Schema
 * Stores information about trusted vendors (cameramen, florists, etc.)
 */
const vendorSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  category: {
    type: String,
    required: true,
    enum: [
      'Cameraman',
      'Makeup Artist',
      'Florist',
      'Decorator',
      'Caterer',
      'DJ',
      'Venue',
      'Photographer',
      'Videographer',
      'Wedding Planner',
      'Other'
    ]
  },
  phoneNumber: {
    type: String,
    required: true
  },
  email: {
    type: String,
    lowercase: true,
    trim: true
  },
  socialLinks: {
    instagram: String,
    facebook: String,
    whatsapp: String,
    website: String
  },
  notes: {
    type: String,
    maxlength: 500
  },
  isActive: {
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
vendorSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

export default mongoose.model('Vendor', vendorSchema);
