const express = require('express');
const router = express.Router();
const Rescue = require('../models/Rescue');

// Get all rescue reports
router.get('/', async (req, res) => {
  try {
    const { status, urgency, page = 1, limit = 10 } = req.query;
    const filter = {};
    
    if (status) filter.status = status;
    if (urgency) filter.urgency = urgency;
    
    const rescues = await Rescue.find(filter)
      .populate('assignedTo')
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ reportDate: -1 });
    
    const total = await Rescue.countDocuments(filter);
    
    res.json({
      rescues,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get single rescue
router.get('/:id', async (req, res) => {
  try {
    const rescue = await Rescue.findById(req.params.id).populate('assignedTo');
    if (!rescue) {
      return res.status(404).json({ message: 'Rescue report not found' });
    }
    res.json(rescue);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create new rescue report
router.post('/', async (req, res) => {
  try {
    const rescue = new Rescue(req.body);
    await rescue.save();
    const populatedRescue = await Rescue.findById(rescue._id).populate('assignedTo');
    res.status(201).json(populatedRescue);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update rescue status
router.put('/:id', async (req, res) => {
  try {
    const rescue = await Rescue.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate('assignedTo');
    
    if (!rescue) {
      return res.status(404).json({ message: 'Rescue report not found' });
    }
    
    res.json(rescue);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete rescue
router.delete('/:id', async (req, res) => {
  try {
    const rescue = await Rescue.findByIdAndDelete(req.params.id);
    if (!rescue) {
      return res.status(404).json({ message: 'Rescue report not found' });
    }
    res.json({ message: 'Rescue report deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Assign volunteer to rescue
router.patch('/:id/assign', async (req, res) => {
  try {
    const { volunteerId } = req.body;
    const rescue = await Rescue.findByIdAndUpdate(
      req.params.id,
      { assignedTo: volunteerId, status: 'investigating' },
      { new: true }
    ).populate('assignedTo');
    
    if (!rescue) {
      return res.status(404).json({ message: 'Rescue report not found' });
    }
    
    res.json(rescue);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;
