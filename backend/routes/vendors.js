import express from 'express';
import Vendor from '../models/Vendor.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

/**
 * @route   GET /api/vendors
 * @desc    Get all vendors (public - limited info)
 * @access  Public
 */
router.get('/', async (req, res) => {
  try {
    const vendors = await Vendor.find({ isActive: true })
      .select('name category')
      .sort({ category: 1, name: 1 });
    
    res.json({
      success: true,
      count: vendors.length,
      vendors
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching vendors'
    });
  }
});

/**
 * @route   GET /api/vendors/admin
 * @desc    Get all vendors with full details (admin)
 * @access  Private
 */
router.get('/admin', authMiddleware, async (req, res) => {
  try {
    const vendors = await Vendor.find().sort({ createdAt: -1 });
    
    res.json({
      success: true,
      count: vendors.length,
      vendors
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching vendors'
    });
  }
});

/**
 * @route   GET /api/vendors/:id
 * @desc    Get vendor by ID (admin)
 * @access  Private
 */
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const vendor = await Vendor.findById(req.params.id);
    
    if (!vendor) {
      return res.status(404).json({
        success: false,
        message: 'Vendor not found'
      });
    }
    
    res.json({
      success: true,
      vendor
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching vendor'
    });
  }
});

/**
 * @route   POST /api/vendors
 * @desc    Create new vendor
 * @access  Private
 */
router.post('/', authMiddleware, async (req, res) => {
  try {
    const vendor = new Vendor(req.body);
    await vendor.save();
    
    res.status(201).json({
      success: true,
      message: 'Vendor created successfully',
      vendor
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
});

/**
 * @route   PUT /api/vendors/:id
 * @desc    Update vendor
 * @access  Private
 */
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const vendor = await Vendor.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!vendor) {
      return res.status(404).json({
        success: false,
        message: 'Vendor not found'
      });
    }
    
    res.json({
      success: true,
      message: 'Vendor updated successfully',
      vendor
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
});

/**
 * @route   DELETE /api/vendors/:id
 * @desc    Delete vendor
 * @access  Private
 */
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const vendor = await Vendor.findByIdAndDelete(req.params.id);
    
    if (!vendor) {
      return res.status(404).json({
        success: false,
        message: 'Vendor not found'
      });
    }
    
    res.json({
      success: true,
      message: 'Vendor deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting vendor'
    });
  }
});

export default router;
