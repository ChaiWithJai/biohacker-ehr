import express from 'express';
import { db } from '../config/db.js';
import { labs } from '../config/schema.js';
import { eq } from 'drizzle-orm';
import { authenticateToken, requireRole } from '../middleware/auth.js';
import { auditMiddleware } from '../middleware/audit.js';

const router = express.Router();

router.get('/', authenticateToken, requireRole('admin', 'clinician', 'researcher'), auditMiddleware('read', 'labs'), async (req, res) => {
  try {
    const allLabs = await db.select().from(labs);
    res.json(allLabs);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/', authenticateToken, requireRole('admin', 'clinician'), auditMiddleware('create', 'lab'), async (req, res) => {
  try {
    const [lab] = await db.insert(labs).values(req.body).returning();
    res.status(201).json(lab);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

export default router;
