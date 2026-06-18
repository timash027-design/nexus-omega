import { Router, Request, Response } from 'express';
import { SystemEvolution } from './types';

const router = Router();
// In-memory storage for demonstration, should be Firestore in production
let evolutions: SystemEvolution[] = [];

router.get('/', (req: Request, res: Response) => {
    res.json(evolutions);
});

router.post('/', (req: Request, res: Response) => {
    const newEvolution: SystemEvolution = {
        id: Math.random().toString(36).substring(7),
        ...req.body,
        timestamp: new Date().toISOString()
    };
    evolutions.push(newEvolution);
    res.status(201).json(newEvolution);
});

router.get('/:id', (req: Request, res: Response) => {
    const evolution = evolutions.find(e => e.id === req.params.id);
    if (!evolution) return res.status(404).json({ message: "Not found" });
    res.json(evolution);
});

router.put('/:id', (req: Request, res: Response) => {
    const index = evolutions.findIndex(e => e.id === req.params.id);
    if (index === -1) return res.status(404).json({ message: "Not found" });
    evolutions[index] = { ...evolutions[index], ...req.body };
    res.json(evolutions[index]);
});

router.delete('/:id', (req: Request, res: Response) => {
    evolutions = evolutions.filter(e => e.id !== req.params.id);
    res.status(204).send();
});

export default router;
