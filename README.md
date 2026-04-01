# Cloudflare To-Do Demo

A hands-on workshop app built with **Astro** on **Cloudflare Workers**. Three exercises progressively add **D1**, **Workers AI**, and **Durable Objects**.

## Prerequisites

- Node.js 18+
- [Wrangler CLI](https://developers.cloudflare.com/workers/wrangler/install-and-update/) (`npm install -g wrangler`)
- A Cloudflare account ([sign up free](https://dash.cloudflare.com/sign-up))

## Quick Start

```bash
git clone https://github.com/cloudflare-webcoda/todo-demo.git
cd todo-demo
npm install
npm run dev          # http://localhost:4321
```

Deploy to Cloudflare Workers:

```bash
npm run deploy
```

---

## Exercise 1 — D1 Persistent Storage (~15 min)

Replace local state with a D1 SQLite database so todos survive page refreshes.

### Steps

1. **Enable the D1 binding** — Open `wrangler.jsonc`, uncomment:
   ```jsonc
   "d1_databases": [
     {
       "binding": "DB",
       "database_name": "todo-db",
       "database_id": "local"
     }
   ],
   ```

2. **Create the database:**
   ```bash
   wrangler d1 create todo-db
   ```
   Copy the `database_id` from the output into `wrangler.jsonc`.

3. **Run the migration:**
   ```bash
   wrangler d1 migrations apply todo-db --local
   wrangler d1 migrations apply todo-db --remote
   ```

4. **Uncomment the API routes** (also uncomment the `import { env }` line at the top of each file):
   - `src/pages/api/todos/index.ts` — uncomment GET and POST handlers
   - `src/pages/api/todos/[id].ts` — uncomment DELETE and PATCH handlers

5. **Update the front-end** — Open `src/components/TodoList.tsx`:
   - In `loadTodos()`: uncomment the `fetch("/api/todos")` block and remove the sample data
   - In `addTodo()`: uncomment the `fetch("/api/todos", ...)` block and remove the local version
   - In `toggleTodo()`: uncomment the `fetch` block and remove the local version
   - In `deleteTodo()`: uncomment the `fetch` block and remove the local version

6. **Deploy & test:**
   ```bash
   npm run deploy
   ```
   Add todos, hard-refresh — they persist!

---

## Exercise 2 — Workers AI Assistant (~15 min)

Add an AI chat panel that reads your to-do list and answers questions.

### Steps

1. **Enable the AI binding** — Open `wrangler.jsonc`, uncomment:
   ```jsonc
   "ai": {
     "binding": "AI"
   },
   ```

2. **Uncomment the API route** — Open `src/pages/api/ai-chat.ts`, uncomment the `import { env }` line and the entire `export const POST` block.

3. **Uncomment the chat component** — Open `src/components/AiChat.tsx`, uncomment the entire file.

4. **Enable the component in the page** — Open `src/pages/index.astro`:
   - Uncomment the `import AiChat` line
   - Uncomment the `<AiChat client:load />` line

5. **Deploy & test:**
   ```bash
   npm run deploy
   ```
   Try asking: _"What should I prioritise today?"_

---

## Exercise 3 — Durable Objects Real-Time Sync (~15 min)

Add WebSocket-powered real-time sync so changes appear instantly across browser tabs.

### Steps

1. **Enable the DO binding** — Open `wrangler.jsonc`, uncomment:
   ```jsonc
   "durable_objects": {
     "bindings": [
       { "name": "TODO_LIST", "class_name": "TodoList" }
     ]
   },
   "migrations": [
     {
       "tag": "v1",
       "new_classes": ["TodoList"]
     }
   ]
   ```

2. **Uncomment the Durable Object class** — Open `src/durable-objects/TodoList.ts`, uncomment the entire file.

3. **Uncomment the WebSocket route** — Open `src/pages/api/ws.ts`, uncomment the `import { env }` line and the `export const GET` block.

4. **Enable WebSocket in the front-end** — Open `src/components/TodoList.tsx`:
   - Uncomment the `const [ws, setWs]` state line
   - Uncomment the entire `useEffect` block for WebSocket connection
   - Uncomment the `ws?.send(...)` lines in `addTodo()`, `toggleTodo()`, and `deleteTodo()`

5. **Deploy & test:**
   ```bash
   npm run deploy
   ```
   Open two browser tabs side-by-side. Add a todo in one — watch it appear in the other!

---

## Project Structure

```
webcoda-demo/
├── migrations/
│   └── 0001_create_todos.sql       # D1 schema (Exercise 1)
├── src/
│   ├── components/
│   │   ├── AiChat.tsx              # AI chat panel (Exercise 2)
│   │   └── TodoList.tsx            # Main todo list component
│   ├── durable-objects/
│   │   └── TodoList.ts             # DO class for real-time sync (Exercise 3)
│   ├── layouts/
│   │   └── Layout.astro            # Base HTML layout
│   ├── pages/
│   │   ├── api/
│   │   │   ├── ai-chat.ts          # Workers AI endpoint (Exercise 2)
│   │   │   ├── todos/
│   │   │   │   ├── index.ts        # GET/POST todos (Exercise 1)
│   │   │   │   └── [id].ts         # DELETE/PATCH todo (Exercise 1)
│   │   │   └── ws.ts               # WebSocket upgrade (Exercise 3)
│   │   └── index.astro             # Main page
│   ├── env.d.ts                    # TypeScript environment types
│   └── types.ts                    # Shared type definitions
├── astro.config.mjs
├── package.json
├── tsconfig.json
└── wrangler.jsonc                  # Cloudflare bindings config
```
