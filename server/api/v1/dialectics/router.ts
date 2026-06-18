import { Router, Request, Response } from 'express';
import { dialecticsEngine } from './engine';
import { Proposal } from './types';

const router = Router();

router.post('/initiate', async (req: Request, res: Response) => {
  const proposal: Proposal = {
    id: Math.random().toString(36).substring(7),
    content: req.body.content,
    noveltyScore: req.body.noveltyScore || 0.5,
    timestamp: new Date().toISOString()
  };

  const feedback = await dialecticsEngine.evaluate(proposal);
  
  res.json({ proposal, feedback });
});

export default router;
