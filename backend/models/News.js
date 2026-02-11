import mongoose from 'mongoose';

const NewsSchema = new mongoose.Schema({
  title: { type: String, required: true },
  body: { type: String, required: true },
  author: { type: String, default: 'Admin' },
  published: { type: Boolean, default: true }
}, { timestamps: true });

export default mongoose.model('News', NewsSchema);
