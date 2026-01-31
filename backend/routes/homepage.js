import express from 'express';
import HomepageContent from '../models/HomepageContent.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

/**
 * @route   GET /api/homepage
 * @desc    Get all homepage content
 * @access  Public
 */
router.get('/', async (req, res) => {
  try {
    const content = await HomepageContent.find();
    
    // Format response as object with sections
    const formattedContent = {};
    content.forEach(item => {
      formattedContent[item.section] = {
        title: item.title,
        content: item.content,
        additionalData: item.additionalData
      };
    });
    
    res.json({
      success: true,
      content: formattedContent
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching homepage content'
    });
  }
});

/**
 * @route   GET /api/homepage/:section
 * @desc    Get specific section content
 * @access  Public
 */
router.get('/:section', async (req, res) => {
  try {
    const content = await HomepageContent.findOne({ section: req.params.section });
    
    if (!content) {
      return res.status(404).json({
        success: false,
        message: 'Section not found'
      });
    }
    
    res.json({
      success: true,
      content
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching content'
    });
  }
});

/**
 * @route   PUT /api/homepage/:section
 * @desc    Update homepage section content
 * @access  Private
 */
router.put('/:section', authMiddleware, async (req, res) => {
  try {
    const { title, content, additionalData } = req.body;
    
    let sectionContent = await HomepageContent.findOne({ section: req.params.section });
    
    if (!sectionContent) {
      // Create new section if it doesn't exist
      sectionContent = new HomepageContent({
        section: req.params.section,
        title,
        content,
        additionalData
      });
    } else {
      // Update existing section
      if (title !== undefined) sectionContent.title = title;
      if (content !== undefined) sectionContent.content = content;
      if (additionalData !== undefined) sectionContent.additionalData = additionalData;
    }
    
    await sectionContent.save();
    
    res.json({
      success: true,
      message: 'Content updated successfully',
      content: sectionContent
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
});

export default router;
