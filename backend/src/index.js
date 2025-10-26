import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import patientsRouter from './routes/patients.js';
import encountersRouter from './routes/encounters.js';
import observationsRouter from './routes/observations.js';
import conditionsRouter from './routes/conditions.js';
import medicationsRouter from './routes/medications.js';
import labsRouter from './routes/labs.js';
import authRouter from './routes/auth.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(helmet());
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5000',
  credentials: true
}));
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Violet Health EHR API' });
});

app.use('/api/auth', authRouter);
app.use('/api/patients', patientsRouter);
app.use('/api/encounters', encountersRouter);
app.use('/api/observations', observationsRouter);
app.use('/api/conditions', conditionsRouter);
app.use('/api/medications', medicationsRouter);
app.use('/api/labs', labsRouter);

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`EHR API server running on port ${PORT}`);
});
