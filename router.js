import express from 'express';
import User from './models/User.js'; // Mongoose or Prisma model
import { sendRegistrationEmail } from './emailService.js';

const router = express.Router();

router.post('/register', async (req, res) => {
  const { name, email, password } = req.body;

  try {
    // Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ success: false, message: 'Email already exists' });
    }

    // Save new user (hash password in real apps!)
    const newUser = await User.create({ name, email, password });

    // Send registration email
    await sendRegistrationEmail(email, name);

    res.json({ success: true, user: { name: newUser.name, email: newUser.email } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Registration failed' });
  }
});

export default router;
