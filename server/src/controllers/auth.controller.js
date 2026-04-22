import bcryptjs from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { validationResult } from 'express-validator';
import User from '../models/User.model.js';

export const register = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, message: errors.array()[0].msg });
    }

    const { name, email, password, college, branch, batch } = req.body;

    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return res.status(400).json({ success: false, message: 'Email already exists' });
    }

    const hashedPassword = await bcryptjs.hash(password, 12);

    const user = new User({
      name,
      email: email.toLowerCase(),
      password: hashedPassword,
      college,
      branch,
      batch
    });

    await user.save();

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
    );

    const userData = {
      id: user._id,
      name: user.name,
      email: user.email,
      college: user.college,
      role: user.role,
      karma: user.karma
    };

    res.status(201).json({ success: true, token, user: userData, message: 'Registration successful' });
  } catch (error) {
    next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, message: errors.array()[0].msg });
    }

    const { email, password } = req.body;

    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      return res.status(400).json({ success: false, message: 'Invalid credentials' });
    }

    const isMatch = await bcryptjs.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ success: false, message: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
    );

    const userData = {
      id: user._id,
      name: user.name,
      email: user.email,
      college: user.college,
      role: user.role,
      karma: user.karma
    };

    res.status(200).json({ success: true, token, user: userData, message: 'Login successful' });
  } catch (error) {
    next(error);
  }
};

export const getMe = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id).select('-password').lean();
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }
    
    const userData = {
      id: user._id,
      name: user.name,
      email: user.email,
      college: user.college,
      role: user.role,
      karma: user.karma,
      branch: user.branch,
      batch: user.batch,
      bio: user.bio,
      avatar: user.avatar
    };

    res.status(200).json({ success: true, user: userData });
  } catch (error) {
    next(error);
  }
};

export const updateProfile = async (req, res, next) => {
  try {
    const { bio, branch, batch } = req.body;
    
    const user = await User.findByIdAndUpdate(
      req.user.id,
      { bio, branch, batch },
      { new: true, runValidators: true }
    ).select('-password');

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    const userData = {
      id: user._id,
      name: user.name,
      email: user.email,
      college: user.college,
      role: user.role,
      karma: user.karma,
      branch: user.branch,
      batch: user.batch,
      bio: user.bio,
      avatar: user.avatar
    };

    res.status(200).json({ success: true, data: userData, message: 'Profile updated successfully' });
  } catch (error) {
    next(error);
  }
};
