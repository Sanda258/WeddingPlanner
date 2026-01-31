import express from 'express';
import Event from '../models/Event.js';
import { authMiddleware } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const router = express.Router();

/**
 * @route   GET /api/events
 * @desc    Get all published events
 * @access  Public
 */
router.get('/', async (req, res) => {
  try {
    const events = await Event.find({ isPublished: true })
      .sort({ eventDate: -1 })
      .select('title description eventDate images isFeatured');
    
    res.json({
      success: true,
      count: events.length,
      events
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching events'
    });
  }
});

/**
 * @route   GET /api/events/featured
 * @desc    Get featured events for homepage
 * @access  Public
 */
router.get('/featured', async (req, res) => {
  try {
    const events = await Event.find({ isFeatured: true, isPublished: true })
      .sort({ eventDate: -1 })
      .limit(6);
    
    res.json({
      success: true,
      count: events.length,
      events
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching featured events'
    });
  }
});

/**
 * @route   GET /api/events/admin
 * @desc    Get all events (admin)
 * @access  Private
 */
router.get('/admin/all', authMiddleware, async (req, res) => {
  try {
    const events = await Event.find().sort({ createdAt: -1 });
    
    res.json({
      success: true,
      count: events.length,
      events
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching events'
    });
  }
});

/**
 * @route   GET /api/events/:id
 * @desc    Get event by ID
 * @access  Public
 */
router.get('/:id', async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    
    if (!event) {
      return res.status(404).json({
        success: false,
        message: 'Event not found'
      });
    }
    
    // Only return published events for non-admin requests
    if (!event.isPublished && !req.admin) {
      return res.status(404).json({
        success: false,
        message: 'Event not found'
      });
    }
    
    res.json({
      success: true,
      event
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching event'
    });
  }
});

/**
 * @route   POST /api/events
 * @desc    Create new event with images
 * @access  Private
 */
router.post('/', authMiddleware, upload.array('images', 10), async (req, res) => {
  try {
    const { title, description, eventDate, isFeatured, isPublished } = req.body;
    
    // Process uploaded images
    const images = req.files ? req.files.map(file => ({
      filename: file.filename,
      path: `/uploads/${file.filename}`
    })) : [];
    
    const event = new Event({
      title,
      description,
      eventDate,
      images,
      isFeatured: isFeatured === 'true',
      isPublished: isPublished === 'true'
    });
    
    await event.save();
    
    res.status(201).json({
      success: true,
      message: 'Event created successfully',
      event
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
});

/**
 * @route   PUT /api/events/:id
 * @desc    Update event
 * @access  Private
 */
router.put('/:id', authMiddleware, upload.array('images', 10), async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    
    if (!event) {
      return res.status(404).json({
        success: false,
        message: 'Event not found'
      });
    }
    
    // Update basic fields
    const { title, description, eventDate, isFeatured, isPublished } = req.body;
    event.title = title || event.title;
    event.description = description || event.description;
    event.eventDate = eventDate || event.eventDate;
    event.isFeatured = isFeatured === 'true';
    event.isPublished = isPublished === 'true';
    
    // Add new images if uploaded
    if (req.files && req.files.length > 0) {
      const newImages = req.files.map(file => ({
        filename: file.filename,
        path: `/uploads/${file.filename}`
      }));
      event.images.push(...newImages);
    }
    
    await event.save();
    
    res.json({
      success: true,
      message: 'Event updated successfully',
      event
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
});

/**
 * @route   DELETE /api/events/:id/image/:imageId
 * @desc    Delete specific image from event
 * @access  Private
 */
router.delete('/:id/image/:imageId', authMiddleware, async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    
    if (!event) {
      return res.status(404).json({
        success: false,
        message: 'Event not found'
      });
    }
    
    const image = event.images.id(req.params.imageId);
    if (!image) {
      return res.status(404).json({
        success: false,
        message: 'Image not found'
      });
    }
    
    // Delete file from filesystem
    const filePath = path.join(__dirname, '../uploads/', image.filename);
    try {
      await fs.unlink(filePath);
    } catch (err) {
      console.error('Error deleting file:', err);
    }
    
    // Remove from database
    event.images.pull(req.params.imageId);
    await event.save();
    
    res.json({
      success: true,
      message: 'Image deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting image'
    });
  }
});

/**
 * @route   DELETE /api/events/:id
 * @desc    Delete event and all associated images
 * @access  Private
 */
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    
    if (!event) {
      return res.status(404).json({
        success: false,
        message: 'Event not found'
      });
    }
    
    // Delete all associated images
    for (const image of event.images) {
      const filePath = path.join(__dirname, '../uploads/', image.filename);
      try {
        await fs.unlink(filePath);
      } catch (err) {
        console.error('Error deleting file:', err);
      }
    }
    
    await Event.findByIdAndDelete(req.params.id);
    
    res.json({
      success: true,
      message: 'Event deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting event'
    });
  }
});

export default router;
