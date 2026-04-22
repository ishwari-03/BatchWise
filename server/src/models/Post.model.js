import mongoose from 'mongoose';

const postSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 150 },
  content: { type: String, required: true, maxlength: 5000 },
  type: { type: String, enum: ['experience', 'tip', 'resource', 'discussion'], required: true },
  author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  company: { type: mongoose.Schema.Types.ObjectId, ref: 'Company' },
  community: { type: mongoose.Schema.Types.ObjectId, ref: 'Community' },
  tags: [{ type: String, lowercase: true }],
  batch: { type: Number },
  college: { type: String },
  isAnonymous: { type: Boolean, default: false },
  upvotes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  upvoteCount: { type: Number, default: 0 },
  views: { type: Number, default: 0 },
  comments: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Comment' }]
}, {
  timestamps: true
});

export default mongoose.model('Post', postSchema);
