import cors from 'cors';
import express from 'express';
import { FRONTEND_URL } from './config/env.js';
import { errorHandler } from './middlewares/error.middleware.js';
import { notFound } from './middlewares/not-found.middleware.js';
import routes from './routes/index.js';

const app = express();
const frontendOrigin = new URL(FRONTEND_URL).origin;

app.use(cors({ origin: [frontendOrigin, 'http://localhost:5500'], credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(routes);
app.use(notFound);
app.use(errorHandler);

export default app;
