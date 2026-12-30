// File: backend/src/routes/apiRoutes.ts
import { Router } from 'express';
import { handleSubmission } from '../controllers/submissionController';
import { getProblems, getProblemById } from '../controllers/problemController';
import { authenticateToken } from '../middleware/authMiddleware';

const router = Router();

// Problem Routes
router.get('/problems', getProblems);
router.get('/problems/:id', getProblemById);

// Submission Route (Protected)
router.post('/submit', authenticateToken, handleSubmission);

export default router;
