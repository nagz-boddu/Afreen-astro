import { Router, Request, Response } from 'express';

const coverageRouter = Router();

/**
 * Reset coverage counters.
 * POST /coverage/reset
 */
coverageRouter.post('/reset', (_req: Request, res: Response) => {
  const coverage = (global as typeof globalThis & {
    __coverage__?: Record<string, any>;
  }).__coverage__;

  if (!coverage) {
    return res.status(200).json({
      success: true,
      message: 'No coverage data available.',
    });
  }

  for (const file of Object.keys(coverage)) {
    const fileCoverage = coverage[file];

    if (fileCoverage.s) {
      for (const key of Object.keys(fileCoverage.s)) {
        fileCoverage.s[key] = 0;
      }
    }

    if (fileCoverage.f) {
      for (const key of Object.keys(fileCoverage.f)) {
        fileCoverage.f[key] = 0;
      }
    }

    if (fileCoverage.b) {
      for (const key of Object.keys(fileCoverage.b)) {
        fileCoverage.b[key] = fileCoverage.b[key].map(() => 0);
      }
    }
  }

  return res.status(200).json({
    success: true,
    message: 'Coverage counters reset successfully.',
  });
});

/**
 * Get current coverage.
 * GET /coverage
 */
coverageRouter.get('/', (_req: Request, res: Response) => {
  const coverage = (global as typeof globalThis & {
    __coverage__?: Record<string, any>;
  }).__coverage__;
  return res.status(200).json(coverage || {});
});

export default coverageRouter;
