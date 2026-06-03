import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true, minlength: 6 },
  college: { type: String, required: true },
  branch: { type: String },
  batch: { type: Number },
  role: { type: String, enum: ['student', 'senior', 'tpo', 'admin'], default: 'student' },
  bio: { type: String, maxlength: 300 },
  karma: { type: Number, default: 0 },
  isPlaced: { type: Boolean, default: false },
  placedAt: { type: mongoose.Schema.Types.ObjectId, ref: 'Company' },
  package: { type: Number }, // in LPA
  avatar: { type: String }
}, {
  timestamps: true
});

export default mongoose.model('User', userSchema);
