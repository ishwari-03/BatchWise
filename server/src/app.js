import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import dotenv from 'dotenv';
dotenv.config();

import authRoutes from './routes/auth.routes.js';
import postRoutes from './routes/post.routes.js';
import companyRoutes from './routes/company.routes.js';
import communityRoutes from './routes/community.routes.js';
import aiRoutes from './routes/ai.routes.js';

import { errorHandler } from './middleware/error.middleware.js';

const app = express();
app.use(cors({ origin: process.env.CLIENT_URL }));
app.use(express.json());
app.use(morgan('dev'));

app.use('/api/auth', authRoutes);
app.use('/api/posts', postRoutes);
app.use('/api/companies', companyRoutes);
app.use('/api/communities', communityRoutes);
app.use('/api/ai', aiRoutes);

app.use(errorHandler);

export default app;
