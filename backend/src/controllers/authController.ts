// File: backend/src/controllers/authController.ts
import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import pool from '../services/db';

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;
  try {
    const user = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
    if (user.rows.length === 0) return res.status(404).json({ message: "User not found" });

    // In production, use bcrypt to compare passwords
    const token = jwt.sign({ id: user.rows[0].id }, process.env.JWT_SECRET!, { expiresIn: '1d' });
    res.json({ token, user: user.rows[0] });
  } catch (error) {
    res.status(500).json({ error: "Auth failed" });
  }
};
