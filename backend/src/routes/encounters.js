import express from 'express';
import { db } from '../config/db.js';
import { encounters } from '../config/schema.js';
import { eq } from 'drizzle-orm';
import { authenticateToken, requireRole } from '../middleware/auth.js';
import { auditMiddleware } from '../middleware/audit.js';

const router = express.Router();

router.get('/', authenticateToken, requireRole('admin', 'clinician', 'researcher'), auditMiddleware('read', 'encounters'), async (req, res) => {
  try {
    const allEncounters = await db.select().from(encounters);
    res.json(allEncounters);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/:id', authenticateToken, auditMiddleware('read', 'encounter'), async (req, res) => {
  try {
    const [encounter] = await db.select().from(encounters).where(eq(encounters.id, parseInt(req.params.id)));
    
    if (!encounter) {
      return res.status(404).json({ error: 'Encounter not found' });
    }
    
    res.json(encounter);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/', authenticateToken, requireRole('admin', 'clinician'), auditMiddleware('create', 'encounter'), async (req, res) => {
  try {
    const [encounter] = await db.insert(encounters).values(req.body).returning();
    res.status(201).json(encounter);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

export default router;
