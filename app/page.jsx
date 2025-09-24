// app/page.tsx
import { sql } from "@/lib/db";
import Link from "next/link";
import PageContent from "@/ui/components/pageContent"

export default async function Home() {
  const posts = await sql`SELECT id, title, body FROM posts ORDER BY created_at DESC`;

  return (
    <main className="max-w-screen">
      <PageContent posts={posts} />
    </main>
  );
}
