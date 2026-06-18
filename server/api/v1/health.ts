import express, { Request, Response, Router } from 'express';

const router = Router();

// Health check endpoint
router.get("/health", async (req: Request, res: Response) => {
  res.json({
    status: "UP",
    version: "1.0.0",
    api: "v1"
  });
});

export default router;
