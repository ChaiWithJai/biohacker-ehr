import express from 'express';
import { db } from '../config/db.js';
import { observations } from '../config/schema.js';
import { eq } from 'drizzle-orm';
import { authenticateToken, requireRole } from '../middleware/auth.js';
import { auditMiddleware } from '../middleware/audit.js';

const router = express.Router();

router.get('/', authenticateToken, requireRole('admin', 'clinician', 'researcher'), auditMiddleware('read', 'observations'), async (req, res) => {
  try {
    const allObservations = await db.select().from(observations);
    res.json(allObservations);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/', authenticateToken, requireRole('admin', 'clinician'), auditMiddleware('create', 'observation'), async (req, res) => {
  try {
    const [observation] = await db.insert(observations).values(req.body).returning();
    res.status(201).json(observation);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

export default router;
