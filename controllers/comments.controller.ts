import type { Request, Response } from 'express';
import { parsePositiveInt } from '../middleware/validation.utils.ts';
import * as commentsService from '../services/comments.service.ts';
import type { CreateCommentDto, UpdateCommentDto } from '../types/comment.types.ts';

export async function getCommentsByPostId(req: Request, res: Response): Promise<void> {
  const postId = parsePositiveInt(req.params.postId, 'postId');
  const comments = await commentsService.getCommentsByPostId(postId);
  res.status(200).json(comments);
}

export async function createComment(req: Request, res: Response): Promise<void> {
  const postId = parsePositiveInt(req.params.postId, 'postId');
  const dto = req.body as CreateCommentDto;
  const comment = await commentsService.createComment(postId, dto);
  res.status(201).json(comment);
}

export async function updateComment(req: Request, res: Response): Promise<void> {
  const id = parsePositiveInt(req.params.id, 'id');
  const dto = req.body as UpdateCommentDto;
  const comment = await commentsService.updateComment(id, dto);
  res.status(200).json(comment);
}

export async function deleteComment(req: Request, res: Response): Promise<void> {
  const id = parsePositiveInt(req.params.id, 'id');
  await commentsService.deleteComment(id);
  res.status(204).send();
}
