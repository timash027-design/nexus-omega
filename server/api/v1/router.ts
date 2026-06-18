import { Router } from 'express';
import healthRouter from './health.js';
import evolutionRouter from './evolution.js';
import dialecticsRouter from './dialectics/router.js';
import usersRouter from './users.js';
import contentRouter from './content.js';
import infraRouter from './infrastructure.js';
import consensusRouter from './consensus.js';
import devopsRouter from './devops.js';
import authRouter from './auth.js';
import jobsRouter from './jobs.js';
import docsRouter from './docs.js';
import memoryRouter from './memory.js';
import graphRouter from './graph.js';
import coordinationRouter from './coordination.js';
import autonomousRouter from './autonomous.js';

const v1Router = Router();

v1Router.use('/system', healthRouter);
v1Router.use('/devops', devopsRouter);
v1Router.use('/evolution', evolutionRouter);
v1Router.use('/dialectics', dialecticsRouter);
v1Router.use('/users', usersRouter);
v1Router.use('/content', contentRouter);
v1Router.use('/infrastructure', infraRouter);
v1Router.use('/consensus', consensusRouter);
v1Router.use('/auth', authRouter);
v1Router.use('/jobs', jobsRouter);
v1Router.use('/docs', docsRouter);
v1Router.use('/memory', memoryRouter);
v1Router.use('/graph', graphRouter);
v1Router.use('/coordination', coordinationRouter);
v1Router.use('/autonomous', autonomousRouter);

export default v1Router;

