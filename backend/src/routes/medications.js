import express from 'express';
import { db } from '../config/db.js';
import { medications } from '../config/schema.js';
import { eq } from 'drizzle-orm';
import { authenticateToken, requireRole } from '../middleware/auth.js';
import { auditMiddleware } from '../middleware/audit.js';

const router = express.Router();

router.get('/', authenticateToken, requireRole('admin', 'clinician', 'researcher'), auditMiddleware('read', 'medications'), async (req, res) => {
  try {
    const allMedications = await db.select().from(medications);
    res.json(allMedications);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/', authenticateToken, requireRole('admin', 'clinician'), auditMiddleware('create', 'medication'), async (req, res) => {
  try {
    const [medication] = await db.insert(medications).values(req.body).returning();
    res.status(201).json(medication);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

export default router;
