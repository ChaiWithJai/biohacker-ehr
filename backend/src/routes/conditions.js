import express from 'express';
import { db } from '../config/db.js';
import { conditions } from '../config/schema.js';
import { eq } from 'drizzle-orm';
import { authenticateToken, requireRole } from '../middleware/auth.js';
import { auditMiddleware } from '../middleware/audit.js';

const router = express.Router();

router.get('/', authenticateToken, requireRole('admin', 'clinician', 'researcher'), auditMiddleware('read', 'conditions'), async (req, res) => {
  try {
    const allConditions = await db.select().from(conditions);
    res.json(allConditions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/', authenticateToken, requireRole('admin', 'clinician'), auditMiddleware('create', 'condition'), async (req, res) => {
  try {
    const [condition] = await db.insert(conditions).values(req.body).returning();
    res.status(201).json(condition);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

export default router;
