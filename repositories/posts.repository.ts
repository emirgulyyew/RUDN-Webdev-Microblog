import { pool } from '../db/pool.ts';
import type {
  CreatePostDto,
  Post,
  PostQueryFilters,
  PostSortOption,
  UpdatePostDto,
} from '../types/post.types.ts';

interface PostRow {
  id: number;
  title: string;
  body: string;
  author_id: number;
  author_display_name: string;
  comments_count: string;
  created_at: Date;
}

function mapPostRow(row: PostRow): Post {
  return {
    id: row.id,
    title: row.title,
    body: row.body,
    author: {
      id: row.author_id,
      displayName: row.author_display_name,
    },
    commentsCount: Number(row.comments_count),
    createdAt: row.created_at.toISOString(),
  };
}

const SORT_SQL_MAP: Record<PostSortOption, string> = {
  new: 'p.created_at DESC, p.id DESC',
  old: 'p.created_at ASC, p.id ASC',
  title: 'p.title ASC, p.id ASC',
};

export async function findPosts(filters: PostQueryFilters): Promise<Post[]> {
  const conditions: string[] = [];
  const values: unknown[] = [];

  if (filters.authorId !== undefined) {
    values.push(filters.authorId);
    conditions.push(`p.author_id = $${values.length}`);
  }

  if (filters.q !== undefined && filters.q.length > 0) {
    values.push(`%${filters.q}%`);
    conditions.push(`p.title ILIKE $${values.length}`);
  }

  const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
  const orderByClause = SORT_SQL_MAP[filters.sort];
  const offset = (filters.page - 1) * filters.limit;

  values.push(filters.limit);
  const limitParam = `$${values.length}`;
  values.push(offset);
  const offsetParam = `$${values.length}`;

  const sql = `
    SELECT
      p.id,
      p.title,
      p.body,
      p.author_id,
      u.display_name AS author_display_name,
      COUNT(c.id) AS comments_count,
      p.created_at
    FROM posts p
    JOIN users u ON u.id = p.author_id
    LEFT JOIN comments c ON c.post_id = p.id
    ${whereClause}
    GROUP BY p.id, u.display_name
    ORDER BY ${orderByClause}
    LIMIT ${limitParam}
    OFFSET ${offsetParam}
  `;

  const result = await pool.query<PostRow>(sql, values);
  return result.rows.map(mapPostRow);
}

export async function findPostById(id: number): Promise<Post | null> {
  const sql = `
    SELECT
      p.id,
      p.title,
      p.body,
      p.author_id,
      u.display_name AS author_display_name,
      COUNT(c.id) AS comments_count,
      p.created_at
    FROM posts p
    JOIN users u ON u.id = p.author_id
    LEFT JOIN comments c ON c.post_id = p.id
    WHERE p.id = $1
    GROUP BY p.id, u.display_name
  `;

  const result = await pool.query<PostRow>(sql, [id]);
  return result.rows[0] ? mapPostRow(result.rows[0]) : null;
}

export async function createPost(dto: CreatePostDto): Promise<Post> {
  const insertResult = await pool.query<{ id: number }>(
    'INSERT INTO posts (title, body, author_id) VALUES ($1, $2, $3) RETURNING id',
    [dto.title, dto.body, dto.authorId],
  );
  const created = await findPostById(insertResult.rows[0].id);
  return created!;
}

export async function updatePost(id: number, dto: UpdatePostDto): Promise<Post | null> {
  const fields: string[] = [];
  const values: unknown[] = [];

  if (dto.title !== undefined) {
    values.push(dto.title);
    fields.push(`title = $${values.length}`);
  }

  if (dto.body !== undefined) {
    values.push(dto.body);
    fields.push(`body = $${values.length}`);
  }

  values.push(id);
  const updateResult = await pool.query(
    `UPDATE posts SET ${fields.join(', ')} WHERE id = $${values.length}`,
    values,
  );

  if ((updateResult.rowCount ?? 0) === 0) {
    return null;
  }

  return findPostById(id);
}

export async function deletePost(id: number): Promise<boolean> {
  const result = await pool.query('DELETE FROM posts WHERE id = $1', [id]);
  return (result.rowCount ?? 0) > 0;
}
