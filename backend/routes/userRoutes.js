const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');

const User = require('../models/user.model');
const { authenticateToken } = require('../jwt');

// Create account
router.post('/create-account', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name) {
      return res.status(400).json({ error: true, message: 'Name is required' });
    }
    if (!email) {
      return res.status(400).json({ error: true, message: 'Email is required' });
    }
    if (!password) {
      return res.status(400).json({ error: true, message: 'Password is required' });
    }

    const isUser = await User.findOne({ email: email });

    if (isUser) {
      return res.json({ error: true, message: 'User already exists' });
    }

    const user = new User({ name, email, password });

    await user.save();

    const accessToken = jwt.sign({ user }, process.env.ACCESS_TOKEN_SECRET, { expiresIn: '3600m' });

    return res.json({ error: false, user, accessToken, message: 'Account created successfully' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: true, message: 'Internal server error' });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email) {
      return res.status(400).json({ message: 'Email is required' });
    }
    if (!password) {
      return res.status(400).json({ message: 'Password is required' });
    }

    const userInfo = await User.findOne({ email: email });

    if (!userInfo) {
      return res.status(400).json({ message: 'User does not exist' });
    }

    if (userInfo.email === email && userInfo.password === password) {
      const user = { user: userInfo };
      const accessToken = jwt.sign(user, process.env.ACCESS_TOKEN_SECRET, { expiresIn: '3600m' });

      return res.json({ error: false, message: 'Login successful', email, accessToken });
    } else {
      return res.status(400).json({ error: true, message: 'Invalid credentials' });
    }
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: true, message: 'Internal server error' });
  }
});

// Get user (protected)
router.get('/get-user', authenticateToken, async (req, res) => {
  try {
    const { user } = req.user;

    const isUser = await User.findOne({ _id: user._id });

    if (!isUser) {
      return res.sendStatus(401);
    }

    return res.json({
      user: { name: isUser.name, email: isUser.email, '_id': isUser._id, createdOn: isUser.cretedOn, },
      message: "",
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: true, message: 'Internal server error' });
  }
});

module.exports = router;
