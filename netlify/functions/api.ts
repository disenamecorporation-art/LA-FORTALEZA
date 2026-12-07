import express from 'express';
import serverless from 'serverless-http';
import { createApiRouter } from '../../server/apiRouter.ts';

const app = express();
app.disable('x-powered-by');
app.use(express.json({ limit: '5mb' }));

const apiRouter = createApiRouter();

// Mount under all possible Netlify Function path prefixes so /api/* always resolves cleanly
app.use('/.netlify/functions/api/api', apiRouter);
app.use('/.netlify/functions/api', apiRouter);
app.use('/api', apiRouter);
app.use('/', apiRouter);

export const handler = serverless(app);
