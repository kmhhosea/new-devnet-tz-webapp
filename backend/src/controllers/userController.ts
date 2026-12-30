// File: backend/src/controllers/userController.ts
import { Request, Response } from 'express';
import pool from '../services/db';
import Redis from 'ioredis';

const redis = new Redis(); // High-performance caching for rankings

export const getLeaderboard = async (req: Request, res: Response) => {
  try {
    // 1. Try to get from Redis cache
    const cachedLeaderboard = await redis.get('global_leaderboard');
    if (cachedLeaderboard) return res.json(JSON.parse(cachedLeaderboard));

    // 2. Fallback to DB
    const result = await pool.query(`
      SELECT username, reputation, streak_count 
      FROM users 
      ORDER BY reputation DESC 
      LIMIT 50
    `);

    // 3. Cache for 5 minutes
    await redis.setex('global_leaderboard', 300, JSON.stringify(result.rows));
    
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: 'Leaderboard unavailable' });
  }
};

// File: backend/src/services/badgeService.ts
export const checkAndAwardBadges = async (userId: string, problemCount: number) => {
  // Logic to award "Algorithm Master" or "IoT Pioneer" based on field
  const badges = [];
  if (problemCount >= 10) badges.push('Consistent Learner');
  if (problemCount >= 50) badges.push('Code Ninja');
  
  // Insert into a user_badges table (Implementation omitted for brevity)
  return badges;
};
