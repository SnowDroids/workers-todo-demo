import type { APIRoute } from "astro";
// import { env } from "cloudflare:workers";

// ── EXERCISE 2: Uncomment the entire export block below ─────────────────────
//
// export const POST: APIRoute = async ({ request }) => {
//   const { messages, todos } = await request.json();
//
//   const systemPrompt = `You are a helpful assistant for a to-do list app.
// Here are the user's current todos:
// ${todos.map((t: any) => `- [${t.completed ? "x" : " "}] ${t.title}`).join("\n")}
//
// Help them prioritise, suggest next actions, or answer questions about their tasks.
// Be concise and actionable.`;
//
//   const response = await env.AI.run(
//     "@cf/meta/llama-3.1-8b-instruct",
//     {
//       messages: [
//         { role: "system", content: systemPrompt },
//         ...messages,
//       ],
//       stream: true,
//     }
//   );
//
//   return new Response(response, {
//     headers: { "Content-Type": "text/event-stream" },
//   });
// };
