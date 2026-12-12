// Admin account banane ke liye (ek baar chalayein)
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import { User } from './models.js';

const { MONGO_URI, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
if (!ADMIN_EMAIL || !ADMIN_PASSWORD || ADMIN_PASSWORD.length < 8) {
  throw new Error('.env mein ADMIN_EMAIL aur 8+ character ADMIN_PASSWORD likhein');
}
await mongoose.connect(MONGO_URI);
if (await User.findOne({ email: ADMIN_EMAIL.toLowerCase() })) console.log('Is email ka account pehle se hai');
else {
  await User.create({ name: 'Admin', email: ADMIN_EMAIL, password: await bcrypt.hash(ADMIN_PASSWORD, 10), role: 'admin' });
  console.log('Admin ban gaya');
}
await mongoose.disconnect();
