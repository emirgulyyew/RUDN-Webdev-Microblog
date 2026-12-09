import express from 'express';
import { errorHandler, notFoundHandler } from './middleware/error.middleware.ts';
import commentsRouter from './routes/comments.routes.ts';
import postsRouter from './routes/posts.routes.ts';
import usersRouter from './routes/users.routes.ts';

const app = express();
const port = Number(process.env.PORT) || 3001;

app.use(express.json());

app.use('/users', usersRouter);
app.use('/posts', postsRouter);
app.use('/comments', commentsRouter);

app.use(notFoundHandler);
app.use(errorHandler);

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
