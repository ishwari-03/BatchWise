import mongoose from 'mongoose';

const companySchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  slug: { type: String, unique: true },
  description: { type: String },
  industry: { type: String },
  rolesOffered: [{ type: String }],
  logo: { type: String },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, {
  timestamps: true
});

companySchema.virtual('experienceCount', {
  ref: 'Post',
  localField: '_id',
  foreignField: 'company',
  count: true
});

companySchema.set('toObject', { virtuals: true });
companySchema.set('toJSON', { virtuals: true });

export default mongoose.model('Company', companySchema);
