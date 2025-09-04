const mongoose = require('mongoose');

const adoptionSchema = new mongoose.Schema({
  animal: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Animal',
    required: true
  },
  adopter: {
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
    yardAccess: Boolean
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected', 'completed'],
    default: 'pending'
  },
  applicationDate: {
    type: Date,
    default: Date.now
  },
  notes: String,
  adoptionFee: {
    type: Number,
    default: 0
  },
  contractSigned: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Adoption', adoptionSchema);
