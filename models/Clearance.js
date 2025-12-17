import mongoose from 'mongoose';

const ClearanceSchema = new mongoose.Schema({
  facultyId: {
    type: String,
    required: true,
    trim: true
  },
  facultyName: {
    type: String,
    required: true,
    trim: true
  },
  department: {
    type: String,
    required: true,
    trim: true
  },
  office: {
    type: String,
    required: true,
    trim: true
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'cleared'],
    default: 'pending'
  },
  remarks: {
    type: String,
    default: ''
  },
  clearanceDate: {
    type: Date,
    default: Date.now
  }
}, { timestamps: true });

export default mongoose.model('Clearance', ClearanceSchema);

