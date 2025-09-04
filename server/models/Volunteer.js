const mongoose = require('mongoose');

const volunteerSchema = new mongoose.Schema({
  personalInfo: {
    name: {
      type: String,
      required: true
    },
    email: {
      type: String,
      required: true,
      unique: true
    },
    phone: {
      type: String,
      required: true
    },
    address: String,
    age: {
      type: Number,
      required: true
    },
    emergencyContact: {
      name: String,
      phone: String,
      relationship: String
    }
  },
  availability: {
    days: [{
      type: String,
      enum: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday']
    }],
    timeSlots: [{
      type: String,
      enum: ['morning', 'afternoon', 'evening']
    }]
  },
  interests: [{
    type: String,
    enum: ['animal_care', 'cleaning', 'feeding', 'walking', 'grooming', 'admin', 'events', 'transport', 'fostering']
  }],
  experience: {
    withAnimals: Boolean,
    description: String,
    previousVolunteering: String
  },
  skills: [String],
  status: {
    type: String,
    enum: ['pending', 'approved', 'active', 'inactive', 'rejected'],
    default: 'pending'
  },
  applicationDate: {
    type: Date,
    default: Date.now
  },
  startDate: Date,
  notes: String,
  trainingCompleted: [String],
  hoursVolunteered: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Volunteer', volunteerSchema);
