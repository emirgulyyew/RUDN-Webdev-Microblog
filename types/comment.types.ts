import type { AuthorSummary } from './post.types.ts';

export interface Comment {
  id: number;
  postId: number;
  body: string;
  author: AuthorSummary;
  createdAt: string;
}

export interface CreateCommentDto {
  body: string;
  authorId: number;
}

export interface UpdateCommentDto {
  body: string;
}
