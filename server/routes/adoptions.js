const express = require('express');
const router = express.Router();
const Adoption = require('../models/Adoption');
const Animal = require('../models/Animal');

// Get all adoptions
router.get('/', async (req, res) => {
  try {
    const adoptions = await Adoption.find()
      .populate('animal')
      .sort({ applicationDate: -1 });
    res.json(adoptions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get single adoption
router.get('/:id', async (req, res) => {
  try {
    const adoption = await Adoption.findById(req.params.id).populate('animal');
    if (!adoption) {
      return res.status(404).json({ message: 'Adoption not found' });
    }
    res.json(adoption);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create new adoption application
router.post('/', async (req, res) => {
  try {
    const adoption = new Adoption(req.body);
    await adoption.save();
    
    // Update animal status to pending
    await Animal.findByIdAndUpdate(
      adoption.animal,
      { adoptionStatus: 'pending' }
    );
    
    const populatedAdoption = await Adoption.findById(adoption._id).populate('animal');
    res.status(201).json(populatedAdoption);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update adoption status
router.put('/:id', async (req, res) => {
  try {
    const adoption = await Adoption.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate('animal');
    
    if (!adoption) {
      return res.status(404).json({ message: 'Adoption not found' });
    }
    
    // Update animal status based on adoption status
    let animalStatus = 'available';
    if (adoption.status === 'approved') animalStatus = 'pending';
    if (adoption.status === 'completed') animalStatus = 'adopted';
    
    await Animal.findByIdAndUpdate(
      adoption.animal._id,
      { adoptionStatus: animalStatus }
    );
    
    res.json(adoption);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete adoption
router.delete('/:id', async (req, res) => {
  try {
    const adoption = await Adoption.findByIdAndDelete(req.params.id);
    if (!adoption) {
      return res.status(404).json({ message: 'Adoption not found' });
    }
    
    // Reset animal status to available
    await Animal.findByIdAndUpdate(
      adoption.animal,
      { adoptionStatus: 'available' }
    );
    
    res.json({ message: 'Adoption deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
