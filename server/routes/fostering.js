const express = require('express');
const router = express.Router();
const Fostering = require('../models/Fostering');
const Animal = require('../models/Animal');

// Get all fostering applications
router.get('/', async (req, res) => {
  try {
    const fostering = await Fostering.find()
      .populate('animal')
      .sort({ createdAt: -1 });
    res.json(fostering);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get single fostering application
router.get('/:id', async (req, res) => {
  try {
    const fostering = await Fostering.findById(req.params.id).populate('animal');
    if (!fostering) {
      return res.status(404).json({ message: 'Fostering application not found' });
    }
    res.json(fostering);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create new fostering application
router.post('/', async (req, res) => {
  try {
    const fostering = new Fostering(req.body);
    await fostering.save();
    
    // Update animal status to pending
    await Animal.findByIdAndUpdate(
      fostering.animal,
      { adoptionStatus: 'pending' }
    );
    
    const populatedFostering = await Fostering.findById(fostering._id).populate('animal');
    res.status(201).json(populatedFostering);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update fostering application
router.put('/:id', async (req, res) => {
  try {
    const fostering = await Fostering.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate('animal');
    
    if (!fostering) {
      return res.status(404).json({ message: 'Fostering application not found' });
    }
    
    // Update animal status based on fostering status
    let animalStatus = 'available';
    if (fostering.status === 'approved') animalStatus = 'pending';
    if (fostering.status === 'active') animalStatus = 'fostered';
    
    await Animal.findByIdAndUpdate(
      fostering.animal._id,
      { adoptionStatus: animalStatus }
    );
    
    res.json(fostering);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete fostering application
router.delete('/:id', async (req, res) => {
  try {
    const fostering = await Fostering.findByIdAndDelete(req.params.id);
    if (!fostering) {
      return res.status(404).json({ message: 'Fostering application not found' });
    }
    
    // Reset animal status to available
    await Animal.findByIdAndUpdate(
      fostering.animal,
      { adoptionStatus: 'available' }
    );
    
    res.json({ message: 'Fostering application deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Add vet visit record
router.post('/:id/vet-visits', async (req, res) => {
  try {
    const fostering = await Fostering.findByIdAndUpdate(
      req.params.id,
      { $push: { vetVisits: req.body } },
      { new: true }
    ).populate('animal');
    
    if (!fostering) {
      return res.status(404).json({ message: 'Fostering application not found' });
    }
    
    res.json(fostering);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;
