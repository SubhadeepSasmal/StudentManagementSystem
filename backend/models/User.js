// models/User.js
import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  },
  role: {
    type: String,
    enum: ['admin', 'teacher', 'student'], default: "student",
    required: true
  },
  resetOTP: String,
  resetOTPExpire: Date,
}, { timestamps: true });


export default mongoose.model('User', userSchema);
