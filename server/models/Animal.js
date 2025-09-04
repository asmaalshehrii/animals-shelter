const mongoose = require('mongoose');

const animalSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  species: {
    type: String,
    required: true,
    enum: ['dog', 'cat', 'bird', 'rabbit', 'other']
  },
  breed: String,
  age: {
    type: Number,
    required: true
  },
  gender: {
    type: String,
    required: true,
    enum: ['male', 'female']
  },
  size: {
    type: String,
    required: true,
    enum: ['small', 'medium', 'large']
  },
  color: String,
  description: {
    en: String,
    ar: String
  },
  healthStatus: {
    type: String,
    enum: ['healthy', 'medical_needs', 'special_care'],
    default: 'healthy'
  },
  vaccinated: {
    type: Boolean,
    default: false
  },
  spayedNeutered: {
    type: Boolean,
    default: false
  },
  images: [String],
  adoptionStatus: {
    type: String,
    enum: ['available', 'pending', 'adopted', 'fostered'],
    default: 'available'
  },
  dateRescued: {
    type: Date,
    default: Date.now
  },
  location: String,
  specialNeeds: [String],
  temperament: [String],
  goodWithKids: Boolean,
  goodWithPets: Boolean,
  houseTrained: Boolean
}, {
  timestamps: true
});

module.exports = mongoose.model('Animal', animalSchema);
