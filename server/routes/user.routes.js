const express = require('express');
const router = express.Router();
const User = require('../models/User');

// GET / - list all users
router.get('/', async (req, res) => {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    res.status(200).json(users);
  } catch (err) {
    res.status(500).json({ error: 'Server error while fetching users', details: err.message });
  }
});

// GET /:id - get single user
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    if (!id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({ error: 'Invalid user id' });
    }

    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.status(200).json(user);
  } catch (err) {
    res.status(500).json({ error: 'Server error while fetching user', details: err.message });
  }
});

// POST / - create user
router.post('/', async (req, res) => {
  try {
    const {
      name,
      email,
      age,
      gender,
      bio,
      location,
      photoUrl,
      interests,
      isVerified,
      isPremium,
      status
    } = req.body;

    if (!name || typeof name !== 'string' || !name.trim()) {
      return res.status(400).json({ error: 'Name is required' });
    }
    if (!email || typeof email !== 'string' || !email.trim()) {
      return res.status(400).json({ error: 'Email is required' });
    }

    const newUser = new User({
      name: name.trim(),
      email: email.trim(),
      age: typeof age === 'number' ? age : Number(age) || undefined,
      gender: gender || '',
      bio: bio || '',
      location: location || '',
      photoUrl: photoUrl || '',
      interests: interests || '',
      isVerified: typeof isVerified === 'boolean' ? isVerified : false,
      isPremium: typeof isPremium === 'boolean' ? isPremium : false,
      status: status || 'active'
    });

    const savedUser = await newUser.save();
    res.status(201).json(savedUser);
  } catch (err) {
    if (err.name === 'ValidationError') {
      return res.status(400).json({ error: 'Validation failed', details: err.message });
    }
    if (err.code === 11000) {
      return res.status(400).json({ error: 'Email already in use' });
    }
    res.status(500).json({ error: 'Server error while creating user', details: err.message });
  }
});

// PUT /:id - update user
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    if (!id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({ error: 'Invalid user id' });
    }

    const {
      name,
      email,
      age,
      gender,
      bio,
      location,
      photoUrl,
      interests,
      isVerified,
      isPremium,
      status
    } = req.body;

    const updateData = {};
    if (name !== undefined) updateData.name = name;
    if (email !== undefined) updateData.email = email;
    if (age !== undefined) updateData.age = Number(age) || undefined;
    if (gender !== undefined) updateData.gender = gender;
    if (bio !== undefined) updateData.bio = bio;
    if (location !== undefined) updateData.location = location;
    if (photoUrl !== undefined) updateData.photoUrl = photoUrl;
    if (interests !== undefined) updateData.interests = interests;
    if (isVerified !== undefined) updateData.isVerified = Boolean(isVerified);
    if (isPremium !== undefined) updateData.isPremium = Boolean(isPremium);
    if (status !== undefined) updateData.status = status;

    const updatedUser = await User.findByIdAndUpdate(
      id,
      { $set: updateData },
      { new: true, runValidators: true }
    );

    if (!updatedUser) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.status(200).json(updatedUser);
  } catch (err) {
    if (err.name === 'ValidationError') {
      return res.status(400).json({ error: 'Validation failed', details: err.message });
    }
    if (err.code === 11000) {
      return res.status(400).json({ error: 'Email already in use' });
    }
    res.status(500).json({ error: 'Server error while updating user', details: err.message });
  }
});

// DELETE /:id - delete user
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    if (!id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({ error: 'Invalid user id' });
    }

    const deletedUser = await User.findByIdAndDelete(id);
    if (!deletedUser) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.status(200).json({ message: 'User deleted successfully', user: deletedUser });
  } catch (err) {
    res.status(500).json({ error: 'Server error while deleting user', details: err.message });
  }
});

module.exports = router;