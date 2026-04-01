import type { APIRoute } from "astro";
// import { env } from "cloudflare:workers";

// ── EXERCISE 1: Uncomment the GET handler below ────────────────────────────
//
// export const GET: APIRoute = async () => {
//   const db = env.DB;
//   const { results } = await db
//     .prepare("SELECT * FROM todos ORDER BY created_at DESC")
//     .all();
//   return Response.json(results);
// };

// ── EXERCISE 1: Uncomment the POST handler below ───────────────────────────
//
// export const POST: APIRoute = async ({ request }) => {
//   const db = env.DB;
//   const { title } = await request.json();
//   const result = await db
//     .prepare("INSERT INTO todos (title) VALUES (?) RETURNING *")
//     .bind(title)
//     .first();
//   return Response.json(result, { status: 201 });
// };
