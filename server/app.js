// Saari APIs yahan hain
import express from 'express';
import cors from 'cors';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User, Complaint } from './models.js';

const app = express();
// Frontend ka address: local mein localhost, deploy ke baad CLIENT_URL (aakhir mein / nahi)
app.use(cors({
  origin: [process.env.CLIENT_URL, 'https://complaintme.netlify.app', 'http://localhost:5173'].filter(Boolean),
}));
app.use(express.json());

// Browser mein seedha backend kholne par yeh dikhega
app.get('/', (req, res) => res.send('Complaint API chal rahi hai'));

// Login ke baad user ko token dete hain
const loginResponse = (user) => ({
  token: jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1d' }),
  user: { name: user.name, role: user.role },
});

// Middleware: check karta hai ki user login hai ya nahi
async function auth(req, res, next) {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    const { id } = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(id);
    if (!req.user) throw new Error();
    next();
  } catch {
    res.status(401).json({ message: 'Please login karein' });
  }
}

app.post('/api/register', async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || String(password || '').length < 8) {
    return res.status(400).json({ message: 'Name, email aur 8+ character password chahiye' });
  }
  const cleanEmail = String(email).toLowerCase().trim();
  if (await User.findOne({ email: cleanEmail })) {
    return res.status(400).json({ message: 'Yeh email pehle se registered hai' });
  }
  const hash = await bcrypt.hash(String(password), 10);
  // role hum khud set karte hain, user se nahi lete
  const user = await User.create({ name, email: cleanEmail, password: hash, role: 'student' });
  res.status(201).json(loginResponse(user));
});

app.post('/api/login', async (req, res) => {
  const user = await User.findOne({ email: String(req.body.email || '').toLowerCase().trim() });
  const ok = user && await bcrypt.compare(String(req.body.password || ''), user.password);
  if (!ok) return res.status(401).json({ message: 'Email ya password galat hai' });
  res.json(loginResponse(user));
});

// Student ko sirf apni, admin ko sabki complaints
app.get('/api/complaints', auth, async (req, res) => {
  const filter = req.user.role === 'admin' ? {} : { student: req.user._id };
  const list = await Complaint.find(filter).populate('student', 'name').sort({ createdAt: -1 });
  res.json(list);
});

app.post('/api/complaints', auth, async (req, res) => {
  if (req.user.role !== 'student') return res.status(403).json({ message: 'Sirf student complaint kar sakta hai' });
  const { title, category, description } = req.body;
  const complaint = await Complaint.create({ student: req.user._id, title, category, description });
  res.status(201).json(complaint);
});

// Sirf admin status badal sakta hai
app.put('/api/complaints/:id', auth, async (req, res) => {
  if (req.user.role !== 'admin') return res.status(403).json({ message: 'Sirf admin' });
  const { status, remark } = req.body;
  const complaint = await Complaint.findByIdAndUpdate(
    req.params.id, { status, remark }, { returnDocument: 'after', runValidators: true });
  if (!complaint) return res.status(404).json({ message: 'Complaint nahi mili' });
  res.json(complaint);
});

// Student apni Pending complaint delete kar sakta hai
app.delete('/api/complaints/:id', auth, async (req, res) => {
  const deleted = await Complaint.findOneAndDelete({ _id: req.params.id, student: req.user._id, status: 'Pending' });
  if (!deleted) return res.status(400).json({ message: 'Yeh complaint delete nahi ho sakti' });
  res.json({ message: 'Deleted' });
});

// Koi bhi error aaye to server band na ho
app.use((err, req, res, next) => {
  const badInput = err.name === 'ValidationError' || err.name === 'CastError';
  if (!badInput) console.error(err);
  res.status(badInput ? 400 : 500).json({ message: badInput ? 'Form sahi se bharein' : 'Server error' });
});

export default app;