const mongoose = require('mongoose');

const fosteringSchema = new mongoose.Schema({
  animal: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Animal',
    required: true
  },
  fosterParent: {
    name: {
      type: String,
      required: true
    },
    email: {
      type: String,
      required: true
    },
    phone: {
      type: String,
      required: true
    },
    address: {
      type: String,
      required: true
    },
    age: {
      type: Number,
      required: true
    },
    occupation: String,
    experience: String,
    livingSituation: String,
    hasOtherPets: Boolean,
    hasChildren: Boolean,
    yardAccess: Boolean,
    homeVisitCompleted: {
      type: Boolean,
      default: false
    }
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'active', 'completed', 'cancelled'],
    default: 'pending'
  },
  startDate: Date,
  endDate: Date,
  expectedDuration: String,
  specialInstructions: String,
  medicalNeeds: [String],
  suppliesProvided: [String],
  suppliesNeeded: [String],
  checkInSchedule: {
    frequency: {
      type: String,
      enum: ['daily', 'weekly', 'bi-weekly', 'monthly']
    },
    nextCheckIn: Date
  },
  notes: String,
  photos: [String],
  vetVisits: [{
    date: Date,
    reason: String,
    notes: String,
    cost: Number
  }]
}, {
  timestamps: true
});

module.exports = mongoose.model('Fostering', fosteringSchema);
