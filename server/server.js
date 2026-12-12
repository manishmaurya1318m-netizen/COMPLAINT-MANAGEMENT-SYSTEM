// Yahan se server start hota hai
import mongoose from 'mongoose';
import app from './app.js';

if (!process.env.JWT_SECRET) throw new Error('.env mein JWT_SECRET likhein');
await mongoose.connect(process.env.MONGO_URI);
const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`Server chal raha hai: http://localhost:${port}`));
