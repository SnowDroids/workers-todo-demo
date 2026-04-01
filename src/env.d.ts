/// <reference types="astro/client" />
/// <reference types="@cloudflare/workers-types" />

declare module "cloudflare:workers" {
  interface Env {
    AI: Ai;
    DB: D1Database;
    TODO_LIST: DurableObjectNamespace;
  }
}
