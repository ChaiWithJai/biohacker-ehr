import express from 'express';
import { db } from '../config/db.js';
import { patients } from '../config/schema.js';
import { eq } from 'drizzle-orm';
import { authenticateToken, requireRole } from '../middleware/auth.js';
import { auditMiddleware } from '../middleware/audit.js';

const router = express.Router();

router.get('/', authenticateToken, requireRole('admin', 'clinician', 'researcher'), auditMiddleware('read', 'patients'), async (req, res) => {
  try {
    const allPatients = await db.select().from(patients);
    res.json(allPatients);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/:id', authenticateToken, requireRole('admin', 'clinician', 'researcher'), auditMiddleware('read', 'patient'), async (req, res) => {
  try {
    const [patient] = await db.select().from(patients).where(eq(patients.id, parseInt(req.params.id)));
    
    if (!patient) {
      return res.status(404).json({ error: 'Patient not found' });
    }
    
    res.json(patient);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/', authenticateToken, requireRole('admin', 'clinician'), auditMiddleware('create', 'patient'), async (req, res) => {
  try {
    const [patient] = await db.insert(patients).values(req.body).returning();
    res.status(201).json(patient);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.put('/:id', authenticateToken, requireRole('admin', 'clinician'), auditMiddleware('update', 'patient'), async (req, res) => {
  try {
    const [patient] = await db.update(patients)
      .set({ ...req.body, updatedAt: new Date() })
      .where(eq(patients.id, parseInt(req.params.id)))
      .returning();
    
    if (!patient) {
      return res.status(404).json({ error: 'Patient not found' });
    }
    
    res.json(patient);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.delete('/:id', authenticateToken, requireRole('admin'), auditMiddleware('delete', 'patient'), async (req, res) => {
  try {
    await db.delete(patients).where(eq(patients.id, parseInt(req.params.id)));
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/:id/export', authenticateToken, requireRole('admin', 'clinician'), auditMiddleware('export', 'patient'), async (req, res) => {
  try {
    const [patient] = await db.select().from(patients).where(eq(patients.id, parseInt(req.params.id)));
    
    if (!patient) {
      return res.status(404).json({ error: 'Patient not found' });
    }
    
    res.setHeader('Content-Disposition', `attachment; filename=patient-${patient.id}-data.json`);
    res.setHeader('Content-Type', 'application/json');
    res.json(patient);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
