// File: backend/src/services/analyticsService.ts
import pool from './db';

export const getStudentPerformance = async (userId: string) => {
  const query = `
    SELECT 
      p.field, 
      AVG(s.score_earned) as avg_score,
      COUNT(s.id) as attempts
    FROM submissions s
    JOIN problems p ON s.problem_id = p.id
    WHERE s.user_id = $1
    GROUP BY p.field
  `;
  
  const result = await pool.query(query, [userId]);
  
  // Logic to find lowest avg_score field
  const weakField = result.rows.reduce((prev, curr) => 
    (prev.avg_score < curr.avg_score) ? prev : curr
  );

  return {
    radarData: result.rows,
    suggestion: `Focus on ${weakField.field} to improve your overall rank.`
  };
};
