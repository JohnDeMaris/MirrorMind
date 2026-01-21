/**
 * Health Check Route
 * Provides endpoint for monitoring service health
 */

import { Router, type Request, type Response } from 'express';

const router = Router();

/**
 * GET /health
 * Returns service health status
 */
router.get('/health', (_req: Request, res: Response) => {
  res.status(200).json({
    status: 'ok',
    timestamp: new Date().toISOString(),
  });
});

export default router;
