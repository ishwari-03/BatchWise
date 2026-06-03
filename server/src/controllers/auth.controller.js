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
      { id: user._id, role: user.role, college: user.college },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
    );

    const userData = {
      id: user._id,
      name: user.name,
      email: user.email,
      college: user.college,
      role: user.role,
      karma: user.karma,
      batch: user.batch,
      branch: user.branch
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
      { id: user._id, role: user.role, college: user.college },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
    );

    const userData = {
      id: user._id,
      name: user.name,
      email: user.email,
      college: user.college,
      role: user.role,
      karma: user.karma,
      batch: user.batch,
      branch: user.branch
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

export const getAllStudents = async (req, res, next) => {
  try {
    const filter = { role: 'student' };
    if (req.user.role === 'tpo') {
      filter.college = req.user.college;
    }

    const students = await User.find(filter)
      .select('-password')
      .populate('placedAt', 'name')
      .sort({ name: 1 })
      .lean();

    res.status(200).json({ success: true, data: students });
  } catch (error) {
    next(error);
  }
};

export const updatePlacementStatus = async (req, res, next) => {
  try {
    const { userId } = req.params;
    const { isPlaced, companyId, packageLpa } = req.body;

    // Check if the current user is a TPO or Admin
    if (req.user.role !== 'tpo' && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    const userToUpdate = await User.findById(userId);
    if (!userToUpdate) {
      return res.status(404).json({ success: false, message: 'Student not found' });
    }

    // TPO can only update students from their own college
    if (req.user.role === 'tpo' && userToUpdate.college !== req.user.college) {
      return res.status(403).json({ success: false, message: 'Not authorized for this college' });
    }

    userToUpdate.isPlaced = isPlaced;
    userToUpdate.placedAt = companyId || undefined;
    userToUpdate.package = packageLpa || undefined;

    await userToUpdate.save();

    res.status(200).json({ success: true, data: userToUpdate, message: 'Placement status updated' });
  } catch (error) {
    next(error);
  }
};
