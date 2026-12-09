import type { Request, Response } from 'express';
import { parsePositiveInt } from '../middleware/validation.utils.ts';
import * as postsService from '../services/posts.service.ts';
import { BadRequestError } from '../types/errors.ts';
import type {
  CreatePostDto,
  PostQueryFilters,
  PostSortOption,
  UpdatePostDto,
} from '../types/post.types.ts';

const ALLOWED_SORTS: readonly PostSortOption[] = ['new', 'old', 'title'];

export async function getPosts(req: Request, res: Response): Promise<void> {
  const filters: PostQueryFilters = {
    sort: 'new',
    limit: 10,
    page: 1,
  };

  if (req.query.authorId !== undefined) {
    filters.authorId = parsePositiveInt(req.query.authorId, 'authorId');
  }

  if (req.query.q !== undefined) {
    if (typeof req.query.q !== 'string') {
      throw new BadRequestError('Параметр q должен быть строкой');
    }
    const trimmedQ = req.query.q.trim();
    if (trimmedQ.length > 0) {
      filters.q = trimmedQ;
    }
  }

  if (req.query.sort !== undefined) {
    if (
      typeof req.query.sort !== 'string' ||
      !ALLOWED_SORTS.includes(req.query.sort as PostSortOption)
    ) {
      throw new BadRequestError('Недопустимое значение параметра sort');
    }
    filters.sort = req.query.sort as PostSortOption;
  }

  if (req.query.limit !== undefined) {
    const limit = parsePositiveInt(req.query.limit, 'limit');
    if (limit > 50) {
      throw new BadRequestError('Параметр limit не может превышать 50');
    }
    filters.limit = limit;
  }

  if (req.query.page !== undefined) {
    filters.page = parsePositiveInt(req.query.page, 'page');
  }

  const posts = await postsService.getPosts(filters);
  res.status(200).json(posts);
}

export async function getPostById(req: Request, res: Response): Promise<void> {
  const id = parsePositiveInt(req.params.id, 'id');
  const post = await postsService.getPostById(id);
  res.status(200).json(post);
}

export async function createPost(req: Request, res: Response): Promise<void> {
  const dto = req.body as CreatePostDto;
  const post = await postsService.createPost(dto);
  res.status(201).json(post);
}

export async function updatePost(req: Request, res: Response): Promise<void> {
  const id = parsePositiveInt(req.params.id, 'id');
  const dto = req.body as UpdatePostDto;
  const post = await postsService.updatePost(id, dto);
  res.status(200).json(post);
}

export async function deletePost(req: Request, res: Response): Promise<void> {
  const id = parsePositiveInt(req.params.id, 'id');
  await postsService.deletePost(id);
  res.status(204).send();
}
