import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { db } from '../config/db.js';
import { users } from '../config/schema.js';
import { eq } from 'drizzle-orm';

const router = express.Router();

const getJWTSecret = () => {
  const JWT_SECRET = process.env.JWT_SECRET;
  if (!JWT_SECRET || JWT_SECRET.length < 32) {
    throw new Error('JWT_SECRET environment variable must be set with at least 32 characters for security');
  }
  return JWT_SECRET;
};

router.post('/register', async (req, res) => {
  try {
    const { email, password, role = 'patient' } = req.body;
    
    const passwordHash = await bcrypt.hash(password, 10);
    
    const [user] = await db.insert(users).values({
      email,
      passwordHash,
      role
    }).returning();
    
    const token = jwt.sign({ userId: user.id, role: user.role }, getJWTSecret());
    
    res.json({ token, user: { id: user.id, email: user.email, role: user.role } });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    const [user] = await db.select().from(users).where(eq(users.email, email)).limit(1);
    
    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    
    const valid = await bcrypt.compare(password, user.passwordHash);
    
    if (!valid) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    
    const token = jwt.sign({ userId: user.id, role: user.role }, getJWTSecret());
    
    res.json({ token, user: { id: user.id, email: user.email, role: user.role } });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

export default router;
