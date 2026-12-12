// Database mein kya-kya save hoga
import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true }, // hash save hota hai, asli password nahi
  role: { type: String, enum: ['student', 'admin'], default: 'student' },
});

const complaintSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true, maxlength: 100 },
  category: { type: String, enum: ['Hostel', 'Classroom', 'Library', 'Internet', 'Other'], required: true },
  description: { type: String, required: true, maxlength: 1000 },
  status: { type: String, enum: ['Pending', 'In Progress', 'Resolved'], default: 'Pending' },
  remark: { type: String, default: '' }, // admin ka jawab
}, { timestamps: true });

export const User = mongoose.model('User', userSchema);
export const Complaint = mongoose.model('Complaint', complaintSchema);
