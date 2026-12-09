import { pool } from '../db/pool.ts';
import type { Comment, CreateCommentDto, UpdateCommentDto } from '../types/comment.types.ts';

interface CommentRow {
  id: number;
  post_id: number;
  body: string;
  author_id: number;
  author_display_name: string;
  created_at: Date;
}

function mapCommentRow(row: CommentRow): Comment {
  return {
    id: row.id,
    postId: row.post_id,
    body: row.body,
    author: {
      id: row.author_id,
      displayName: row.author_display_name,
    },
    createdAt: row.created_at.toISOString(),
  };
}

export async function findCommentsByPostId(postId: number): Promise<Comment[]> {
  const sql = `
    SELECT
      c.id,
      c.post_id,
      c.body,
      c.author_id,
      u.display_name AS author_display_name,
      c.created_at
    FROM comments c
    JOIN users u ON u.id = c.author_id
    WHERE c.post_id = $1
    ORDER BY c.created_at ASC, c.id ASC
  `;

  const result = await pool.query<CommentRow>(sql, [postId]);
  return result.rows.map(mapCommentRow);
}

export async function findCommentById(id: number): Promise<Comment | null> {
  const sql = `
    SELECT
      c.id,
      c.post_id,
      c.body,
      c.author_id,
      u.display_name AS author_display_name,
      c.created_at
    FROM comments c
    JOIN users u ON u.id = c.author_id
    WHERE c.id = $1
  `;

  const result = await pool.query<CommentRow>(sql, [id]);
  return result.rows[0] ? mapCommentRow(result.rows[0]) : null;
}

export async function createComment(postId: number, dto: CreateCommentDto): Promise<Comment> {
  const insertResult = await pool.query<{ id: number }>(
    'INSERT INTO comments (post_id, author_id, body) VALUES ($1, $2, $3) RETURNING id',
    [postId, dto.authorId, dto.body],
  );
  const created = await findCommentById(insertResult.rows[0].id);
  return created!;
}

export async function updateComment(id: number, dto: UpdateCommentDto): Promise<Comment | null> {
  const updateResult = await pool.query(
    'UPDATE comments SET body = $1 WHERE id = $2',
    [dto.body, id],
  );

  if ((updateResult.rowCount ?? 0) === 0) {
    return null;
  }

  return findCommentById(id);
}

export async function deleteComment(id: number): Promise<boolean> {
  const result = await pool.query('DELETE FROM comments WHERE id = $1', [id]);
  return (result.rowCount ?? 0) > 0;
}
