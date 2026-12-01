import express, { type Express } from 'express';
import type { HealthResponse } from '@hyperfit/contracts';

export function createApp(): Express {
  const app = express();
  app.disable('x-powered-by');

  app.get('/health', (_req, res) => {
    res.json({ status: 'ok' } satisfies HealthResponse);
  });

  return app;
}
