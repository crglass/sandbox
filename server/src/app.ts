import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import 'express-async-errors';
import knowledgeObjectRoutes from './routes/knowledgeObjectRoutes';
import collectionRoutes from './routes/collectionRoutes';
import docsRoutes from './routes/docsRoutes';
import { errorHandler } from './utils/errorHandler';

const app = express();

app.use(cors());
app.use(helmet());
app.use(express.json({ limit: '1mb' }));
app.use(morgan('dev'));

app.use('/api/docs', docsRoutes);
app.use('/api/knowledge-objects', knowledgeObjectRoutes);
app.use('/api/collections', collectionRoutes);

app.use('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.use(errorHandler);

export default app;
