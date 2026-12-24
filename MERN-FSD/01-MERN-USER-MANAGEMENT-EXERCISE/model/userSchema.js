const mongoose = require('mongoose');

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{8,}$/;

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    trim: true,
    match: [emailRegex, 'Please provide a valid email address'],
  },
  password: {
    type: String,
    select: false,
    validate: {
      validator: function (value) {
        if (value === undefined || value === null || value === '') return true;
        return passwordRegex.test(value);
      },
      message: 'Password must be at least 8 characters and contain uppercase, lowercase, and a special character',
    },
  },
  age: {
    type: Number,
    required: [true, 'Age is required'],
    min: [18, 'Age must be 18 or above'],
  },
  role: {
    type: String,
    default: 'USER',
    enum: { values: ['USER', 'ADMIN'], message: 'Role must be USER or ADMIN' },
  },
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);   