import * as commentsRepo from '../repositories/comments.repository.ts';
import * as postsRepo from '../repositories/posts.repository.ts';
import * as usersRepo from '../repositories/users.repository.ts';
import type { Comment, CreateCommentDto, UpdateCommentDto } from '../types/comment.types.ts';
import { BadRequestError, NotFoundError } from '../types/errors.ts';

export async function getCommentsByPostId(postId: number): Promise<Comment[]> {
  const post = await postsRepo.findPostById(postId);
  if (!post) {
    throw new NotFoundError('Пост не найден');
  }
  return commentsRepo.findCommentsByPostId(postId);
}

export async function createComment(postId: number, dto: CreateCommentDto): Promise<Comment> {
  const post = await postsRepo.findPostById(postId);
  if (!post) {
    throw new NotFoundError('Пост не найден');
  }

  const author = await usersRepo.findUserById(dto.authorId);
  if (!author) {
    throw new BadRequestError('Указанный автор не существует');
  }

  return commentsRepo.createComment(postId, dto);
}

export async function updateComment(id: number, dto: UpdateCommentDto): Promise<Comment> {
  const updated = await commentsRepo.updateComment(id, dto);
  if (!updated) {
    throw new NotFoundError('Комментарий не найден');
  }
  return updated;
}

export async function deleteComment(id: number): Promise<void> {
  const deleted = await commentsRepo.deleteComment(id);
  if (!deleted) {
    throw new NotFoundError('Комментарий не найден');
  }
}
