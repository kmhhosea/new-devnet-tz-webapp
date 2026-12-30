// File: backend/src/controllers/submissionController.ts
import { Request, Response } from 'express';
import pool from '../services/db';
import axios from 'axios';

export const handleSubmission = async (req: Request, res: Response) => {
  const { problemId, code, language } = req.body;
  const userId = (req as any).user.id;

  try {
    // 1. Fetch Problem Details (Test Cases & AI Flag)
    const problemRes = await pool.query('SELECT * FROM problems WHERE id = $1', [problemId]);
    const problem = problemRes.rows[0];

    if (!problem) return res.status(404).json({ message: 'Problem not found' });

    // 2. Run Automated Test Cases (Simplified Mock)
    let testPassed = true;
    const results = problem.test_cases.map((tc: any) => {
      // In production, use a library like 'isolated-vm' or 'docker-lambda'
      return { input: tc.input, passed: true }; 
    });

    // 3. AI Grading Integration (Step 4: Connecting Services)
    let aiFeedback = '';
    let finalScore = problem.base_points;

    if (problem.is_open_ended || testPassed) {
      const aiResponse = await axios.post('http://ai-grading-service:8000/grade', {
        code,
        language,
        problem_description: problem.description,
        test_cases: problem.test_cases
      });
      aiFeedback = aiResponse.data.feedback;
      finalScore = aiResponse.data.score;
    }

    // 4. Record Submission & Update User Reputation
    const submissionId = await pool.query(
      `INSERT INTO submissions (user_id, problem_id, code_body, language, status, ai_feedback, score_earned) 
       VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING id`,
      [userId, problemId, code, language, 'completed', aiFeedback, finalScore]
    );

    await pool.query('UPDATE users SET reputation = reputation + $1 WHERE id = $2', [finalScore, userId]);

    res.json({
      success: true,
      score: finalScore,
      feedback: aiFeedback,
      testResults: results
    });

  } catch (error) {
    console.error('Submission Error:', error);
    res.status(500).json({ error: 'Grading service failed' });
  }
};
