import mongoose from 'mongoose'

const enquirySchema = new mongoose.Schema({
  ref: { type: String, required: true, unique: true, index: true },
  name: { type: String, required: true, trim: true, maxlength: 100 },
  phone: { type: String, required: true, trim: true, maxlength: 30 },
  email: { type: String, trim: true, lowercase: true, maxlength: 160 },
  organisation: { type: String, trim: true, maxlength: 120 },
  topic: { type: String, required: true, trim: true, maxlength: 60 },
  product: { type: String, trim: true, maxlength: 60 },
  message: { type: String, required: true, trim: true, maxlength: 3000 },
  page: { type: String, trim: true, maxlength: 200 },
  status: { type: String, enum: ['new', 'in_progress', 'closed'], default: 'new' },
  notified: { type: Boolean, default: false },
  acknowledged: { type: Boolean, default: false },
  mailError: { type: String, maxlength: 500 },
  ip: { type: String, maxlength: 64 },
  userAgent: { type: String, maxlength: 300 },
}, { timestamps: true })

export default mongoose.model('Enquiry', enquirySchema)
