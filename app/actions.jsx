// app/actions.ts
'use server';
import { sql } from '@/lib/db';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function createPost(formData) {
  const title = formData.get('title')?.toString();
  const body = formData.get('body')?.toString();
  if (!title || !body) return;
  await sql`INSERT INTO posts (title, body) VALUES (${title}, ${body})`;
  revalidatePath('/');
}

export async function updatePost(formData) {
  const id = formData.get('id')?.toString();
  const title = formData.get('title')?.toString();
  const body = formData.get('body')?.toString();
  if (!title || !body) return;
  await sql`UPDATE posts SET title = ${title}, body = ${body} WHERE id = ${id}`;
  revalidatePath(`/posts/${id}`);
  revalidatePath('/');
}

export async function deletePost(id) {
  // const id = formData.get('id')?.toString();
  await sql`DELETE FROM posts WHERE id = ${id}`;
  revalidatePath('/');
  redirect('/');
}
