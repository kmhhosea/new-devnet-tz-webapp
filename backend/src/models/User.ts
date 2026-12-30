// File: backend/src/models/User.ts
import { Pool } from 'pg';

// We assume a 'db' instance is passed or imported
export interface User {
  id: string;
  username: string;
  email: string;
  reputation: number;
  streak_count: number;
}

// File: backend/src/middleware/authMiddleware.ts
import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

export const authenticateToken = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) return res.status(401).json({ message: 'Access Token Required' });

  jwt.verify(token, process.env.JWT_SECRET as string, (err: any, user: any) => {
    if (err) return res.status(403).json({ message: 'Invalid or Expired Token' });
    (req as any).user = user;
    next();
  });
};
