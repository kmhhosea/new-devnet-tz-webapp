// File: backend/src/controllers/problemController.ts
import { Request, Response } from 'express';
import pool from '../services/db'; // Database connection utility

export const getProblems = async (req: Request, res: Response) => {
  try {
    const { field, difficulty } = req.query;
    let queryText = 'SELECT * FROM problems';
    const params: any[] = [];

    if (field || difficulty) {
      queryText += ' WHERE';
      if (field) {
        params.push(field);
        queryText += ` field = $${params.length}`;
      }
      if (difficulty) {
        if (params.length > 0) queryText += ' AND';
        params.push(difficulty);
        queryText += ` difficulty = $${params.length}`;
      }
    }

    const result = await pool.query(queryText, params);
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

export const getProblemById = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const result = await pool.query('SELECT * FROM problems WHERE id = $1', [id]);
    if (result.rows.length === 0) return res.status(404).json({ message: 'Problem not found' });
    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch problem details' });
  }
};
