import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';

// Initialize Express
const app = express();

const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret';
const MONGO_URI = process.env.MONGO_URI;

// Middleware
app.use(cors({
  origin: [
    "http://localhost:5173",
    "https://studentmanagementsystem-frontend-x9ru.onrender.com"
  ],
  methods: ["GET","POST","PUT","DELETE","OPTIONS"],
  allowedHeaders: ["Content-Type","Authorization"],
  credentials: true
}));

app.use(express.json());

// Import Routes
import authRoutes from './routes/authRoutes.js';
import studentRoutes from './routes/Studentroutes.js';
import totalRoutes from './routes/total.js';
import teacherRoutes from './routes/Teacherroutes.js';
import marksRoutes from './routes/Marksroutes.js';
import attendanceRoutes from './routes/Attendanceroutes.js';
import subjectRoutes from './routes/Subjectroutes.js';



// Use Routes
app.use('/api/auth', authRoutes);
app.use('/api/student', studentRoutes);
app.use('/api/total', totalRoutes);
app.use('/api/teacher', teacherRoutes);
app.use('/api/marks', marksRoutes);
app.use('/api/attendance', attendanceRoutes);
app.use('/api/subjects', subjectRoutes);


// Connect to MongoDB
mongoose.connect(MONGO_URI)
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.log(err));

// Basic route
app.get('/', (req, res) => {
  res.send('Hello Subhadeep');
});

// Start Server
app.listen(PORT, () => 
  console.log(`Server running on port ${process.env.PORT}`));
