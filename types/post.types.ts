export interface AuthorSummary {
  id: number;
  displayName: string;
}

export interface Post {
  id: number;
  title: string;
  body: string;
  author: AuthorSummary;
  commentsCount: number;
  createdAt: string;
}

export interface CreatePostDto {
  title: string;
  body: string;
  authorId: number;
}

export interface UpdatePostDto {
  title?: string;
  body?: string;
}

export type PostSortOption = 'new' | 'old' | 'title';

export interface PostQueryFilters {
  authorId?: number;
  q?: string;
  sort: PostSortOption;
  limit: number;
  page: number;
}
