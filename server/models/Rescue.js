const mongoose = require('mongoose');

const rescueSchema = new mongoose.Schema({
  reporter: {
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
    }
  },
  animal: {
    species: {
      type: String,
      required: true,
      enum: ['dog', 'cat', 'bird', 'rabbit', 'other']
    },
    description: {
      type: String,
      required: true
    },
    condition: {
      type: String,
      enum: ['good', 'injured', 'sick', 'critical', 'unknown'],
      default: 'unknown'
    },
    approximateAge: String,
    color: String,
    size: {
      type: String,
      enum: ['small', 'medium', 'large', 'unknown'],
      default: 'unknown'
    }
  },
  location: {
    address: {
      type: String,
      required: true
    },
    city: {
      type: String,
      required: true
    },
    coordinates: {
      lat: Number,
      lng: Number
    }
  },
  urgency: {
    type: String,
    enum: ['low', 'medium', 'high', 'critical'],
    default: 'medium'
  },
  status: {
    type: String,
    enum: ['reported', 'investigating', 'rescued', 'completed', 'cancelled'],
    default: 'reported'
  },
  reportDate: {
    type: Date,
    default: Date.now
  },
  rescueDate: Date,
  notes: String,
  images: [String],
  assignedTo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Volunteer'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Rescue', rescueSchema);
