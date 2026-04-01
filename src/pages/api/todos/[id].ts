import type { APIRoute } from "astro";
// import { env } from "cloudflare:workers";

// ── EXERCISE 1: Uncomment the DELETE handler below ─────────────────────────
//
// export const DELETE: APIRoute = async ({ params }) => {
//   const db = env.DB;
//   await db.prepare("DELETE FROM todos WHERE id = ?").bind(params.id).run();
//   return Response.json({ success: true });
// };

// ── EXERCISE 1: Uncomment the PATCH handler below ─────────────────────────
//
// export const PATCH: APIRoute = async ({ params, request }) => {
//   const db = env.DB;
//   const { completed } = await request.json();
//   const result = await db
//     .prepare(
//       "UPDATE todos SET completed = ?, updated_at = datetime('now') WHERE id = ? RETURNING *"
//     )
//     .bind(completed ? 1 : 0, params.id)
//     .first();
//   return Response.json(result);
// };
