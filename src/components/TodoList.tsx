import { useState, useEffect, useCallback } from "react";
import type { Todo } from "../types";

// ── Base todo app with local state (works out of the box) ───────────────────
// Exercise 1 replaces local state with D1 API calls
// Exercise 3 adds WebSocket real-time sync

export default function TodoList() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [newTitle, setNewTitle] = useState("");
  // ── EXERCISE 3: Uncomment the line below ──────────────────────────────────
  // const [ws, setWs] = useState<WebSocket | null>(null);

  // ── Load todos ────────────────────────────────────────────────────────────
  const loadTodos = useCallback(async () => {
    // ── EXERCISE 1: Uncomment the block below ─────────────────────────────
    // const res = await fetch("/api/todos");
    // const data = await res.json();
    // setTodos(data);
  }, []);

  useEffect(() => {
    loadTodos();
  }, [loadTodos]);

  // ── EXERCISE 3: Uncomment the entire useEffect below for WebSocket ───────
  // useEffect(() => {
  //   const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";
  //   const socket = new WebSocket(`${protocol}//${window.location.host}/api/ws`);
  //
  //   socket.onmessage = (event) => {
  //     const data = JSON.parse(event.data);
  //     if (data.type === "todo-added") {
  //       setTodos((prev) => [data.todo, ...prev]);
  //     }
  //     if (data.type === "todo-deleted") {
  //       setTodos((prev) => prev.filter((t) => t.id !== data.id));
  //     }
  //     if (data.type === "todo-toggled") {
  //       setTodos((prev) =>
  //         prev.map((t) =>
  //           t.id === data.id ? { ...t, completed: data.completed } : t
  //         )
  //       );
  //     }
  //   };
  //
  //   socket.onopen = () => console.log("WebSocket connected");
  //   socket.onclose = () => console.log("WebSocket disconnected");
  //
  //   setWs(socket);
  //   return () => socket.close();
  // }, []);

  // ── Load sample todos ─────────────────────────────────────────────────────
  function loadSampleTodos() {
    const now = new Date().toISOString();
    setTodos([
      { id: "1", title: "Welcome to the Cloudflare To-Do app!", completed: false, created_at: now, updated_at: now },
      { id: "2", title: "Try adding a new todo below", completed: false, created_at: now, updated_at: now },
      { id: "3", title: "Complete Exercise 1 for persistence", completed: false, created_at: now, updated_at: now },
    ]);
  }

  // ── Add a todo ────────────────────────────────────────────────────────────
  async function addTodo(e: React.FormEvent) {
    e.preventDefault();
    if (!newTitle.trim()) return;

    // ── EXERCISE 1: Uncomment the block below and remove the local version ─
    // const res = await fetch("/api/todos", {
    //   method: "POST",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify({ title: newTitle }),
    // });
    // const todo = await res.json();
    // setTodos((prev) => [todo, ...prev]);
    //
    // // ── EXERCISE 3: Uncomment the line below to broadcast via WebSocket ──
    // // ws?.send(JSON.stringify({ type: "todo-added", todo }));

    // Remove this local-only block when enabling Exercise 1
    const todo: Todo = {
      id: crypto.randomUUID(),
      title: newTitle,
      completed: false,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    setTodos((prev) => [todo, ...prev]);

    setNewTitle("");
  }

  // ── Toggle a todo ─────────────────────────────────────────────────────────
  async function toggleTodo(id: string) {
    const todo = todos.find((t) => t.id === id);
    if (!todo) return;

    // ── EXERCISE 1: Uncomment the block below and remove the local version ─
    // await fetch(`/api/todos/${id}`, {
    //   method: "PATCH",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify({ completed: !todo.completed }),
    // });
    //
    // // ── EXERCISE 3: Uncomment the line below to broadcast via WebSocket ──
    // // ws?.send(JSON.stringify({ type: "todo-toggled", id, completed: !todo.completed }));

    // Remove this local-only block when enabling Exercise 1
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  }

  // ── Delete a todo ─────────────────────────────────────────────────────────
  async function deleteTodo(id: string) {
    // ── EXERCISE 1: Uncomment the block below and remove the local version ─
    // await fetch(`/api/todos/${id}`, { method: "DELETE" });
    //
    // // ── EXERCISE 3: Uncomment the line below to broadcast via WebSocket ──
    // // ws?.send(JSON.stringify({ type: "todo-deleted", id }));

    // Remove this local-only block when enabling Exercise 1
    setTodos((prev) => prev.filter((t) => t.id !== id));
  }

  return (
    <div style={styles.panel}>
      <h2 style={styles.heading}>My Todos</h2>

      <form onSubmit={addTodo} style={styles.form}>
        <input
          type="text"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          placeholder="What needs to be done?"
          style={styles.input}
        />
        <button type="submit" style={styles.addBtn}>
          Add
        </button>
      </form>

      <ul style={styles.list}>
        {todos.map((todo) => (
          <li key={todo.id} style={styles.item}>
            <label style={styles.label}>
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleTodo(todo.id)}
                style={styles.checkbox}
              />
              <span
                style={{
                  textDecoration: todo.completed ? "line-through" : "none",
                  color: todo.completed ? "#999" : "#1a1a1a",
                  flex: 1,
                }}
              >
                {todo.title}
              </span>
            </label>
            <button
              onClick={() => deleteTodo(todo.id)}
              style={styles.deleteBtn}
              title="Delete"
            >
              ×
            </button>
          </li>
        ))}
      </ul>

      {todos.length === 0 && (
        <div style={styles.emptyState}>
          <p style={styles.empty}>No todos yet. Add one above!</p>
          <button onClick={loadSampleTodos} style={styles.sampleBtn}>
            Load sample todos
          </button>
        </div>
      )}
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  panel: {
    background: "#fff",
    borderRadius: "12px",
    padding: "1.5rem",
    boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
  },
  heading: {
    fontSize: "1.25rem",
    fontWeight: 600,
    marginBottom: "1rem",
  },
  form: {
    display: "flex",
    gap: "0.5rem",
    marginBottom: "1rem",
  },
  input: {
    flex: 1,
    padding: "0.6rem 0.75rem",
    border: "1px solid #ddd",
    borderRadius: "8px",
    fontSize: "0.9rem",
    outline: "none",
  },
  addBtn: {
    padding: "0.6rem 1.25rem",
    background: "#f48120",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    fontSize: "0.9rem",
    fontWeight: 600,
    cursor: "pointer",
  },
  list: {
    listStyle: "none",
    padding: 0,
    margin: 0,
  },
  item: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0.6rem 0",
    borderBottom: "1px solid #f0f0f0",
  },
  label: {
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
    flex: 1,
    cursor: "pointer",
  },
  checkbox: {
    width: "18px",
    height: "18px",
    accentColor: "#f48120",
  },
  deleteBtn: {
    background: "none",
    border: "none",
    color: "#ccc",
    fontSize: "1.25rem",
    cursor: "pointer",
    padding: "0 0.25rem",
    lineHeight: 1,
  },
  emptyState: {
    display: "flex",
    flexDirection: "column" as const,
    alignItems: "center",
    gap: "0.75rem",
    padding: "2rem 0",
  },
  empty: {
    textAlign: "center" as const,
    color: "#999",
    margin: 0,
    fontSize: "0.9rem",
  },
  sampleBtn: {
    padding: "0.5rem 1rem",
    background: "none",
    color: "#f48120",
    border: "1px solid #f48120",
    borderRadius: "8px",
    fontSize: "0.85rem",
    fontWeight: 600,
    cursor: "pointer",
  },
};
