import mongoose from 'mongoose';

const ScheduleSchema = new mongoose.Schema({
  trainId: { type: String, required: true },
  route: { type: String, required: true },
  departure: { type: String, required: true },
  arrival: { type: String, required: true },
  days: { type: [String], default: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'] },
  notes: { type: String }
}, { timestamps: true });

export default mongoose.model('Schedule', ScheduleSchema);
