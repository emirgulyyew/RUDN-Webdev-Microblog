import * as postsRepo from '../repositories/posts.repository.ts';
import * as usersRepo from '../repositories/users.repository.ts';
import { BadRequestError, NotFoundError } from '../types/errors.ts';
import type {
  CreatePostDto,
  Post,
  PostQueryFilters,
  UpdatePostDto,
} from '../types/post.types.ts';

export async function getPosts(filters: PostQueryFilters): Promise<Post[]> {
  return postsRepo.findPosts(filters);
}

export async function getPostById(id: number): Promise<Post> {
  const post = await postsRepo.findPostById(id);
  if (!post) {
    throw new NotFoundError('Пост не найден');
  }
  return post;
}

export async function createPost(dto: CreatePostDto): Promise<Post> {
  const author = await usersRepo.findUserById(dto.authorId);
  if (!author) {
    throw new BadRequestError('Указанный автор не существует');
  }
  return postsRepo.createPost(dto);
}

export async function updatePost(id: number, dto: UpdatePostDto): Promise<Post> {
  const updated = await postsRepo.updatePost(id, dto);
  if (!updated) {
    throw new NotFoundError('Пост не найден');
  }
  return updated;
}

export async function deletePost(id: number): Promise<void> {
  const deleted = await postsRepo.deletePost(id);
  if (!deleted) {
    throw new NotFoundError('Пост не найден');
  }
}
