// ── EXERCISE 2: Uncomment this entire file ──────────────────────────────────
//
// import { useState, useRef, useEffect } from "react";
// import type { Message } from "../types";
//
// export default function AiChat() {
//   const [messages, setMessages] = useState<Message[]>([]);
//   const [input, setInput] = useState("");
//   const [isLoading, setIsLoading] = useState(false);
//   const messagesEndRef = useRef<HTMLDivElement>(null);
//
//   useEffect(() => {
//     messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
//   }, [messages]);
//
//   async function handleSend(e: React.FormEvent) {
//     e.preventDefault();
//     if (!input.trim() || isLoading) return;
//
//     const userMsg: Message = { role: "user", content: input };
//     const updated = [...messages, userMsg];
//     setMessages(updated);
//     setInput("");
//     setIsLoading(true);
//
//     // Fetch the current todos from the API (or from local state if 2a not done)
//     let todos: any[] = [];
//     try {
//       const todosRes = await fetch("/api/todos");
//       if (todosRes.ok) todos = await todosRes.json();
//     } catch {
//       // If the todos API isn't enabled yet, send an empty list
//     }
//
//     try {
//       const res = await fetch("/api/ai-chat", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ messages: updated, todos }),
//       });
//
//       if (!res.ok) throw new Error("AI request failed");
//
//       const reader = res.body!.getReader();
//       const decoder = new TextDecoder();
//       let assistantContent = "";
//
//       setMessages((prev) => [
//         ...prev,
//         { role: "assistant", content: "" },
//       ]);
//
//       while (true) {
//         const { done, value } = await reader.read();
//         if (done) break;
//
//         const chunk = decoder.decode(value, { stream: true });
//         assistantContent += chunk;
//
//         setMessages((prev) => {
//           const copy = [...prev];
//           copy[copy.length - 1] = {
//             role: "assistant",
//             content: assistantContent,
//           };
//           return copy;
//         });
//       }
//     } catch (err) {
//       setMessages((prev) => [
//         ...prev,
//         {
//           role: "assistant",
//           content: "Sorry, something went wrong. Is the AI binding enabled?",
//         },
//       ]);
//     } finally {
//       setIsLoading(false);
//     }
//   }
//
//   return (
//     <div style={styles.panel}>
//       <h2 style={styles.heading}>AI Assistant</h2>
//       <p style={styles.hint}>
//         Ask about your todos — e.g. "What should I prioritise today?"
//       </p>
//
//       <div style={styles.messages}>
//         {messages.length === 0 && (
//           <p style={styles.empty}>No messages yet. Ask the AI something!</p>
//         )}
//         {messages.map((msg, i) => (
//           <div
//             key={i}
//             style={{
//               ...styles.message,
//               ...(msg.role === "user" ? styles.userMsg : styles.assistantMsg),
//             }}
//           >
//             <div style={styles.msgRole}>
//               {msg.role === "user" ? "You" : "AI"}
//             </div>
//             <div style={styles.msgContent}>{msg.content}</div>
//           </div>
//         ))}
//         {isLoading && messages[messages.length - 1]?.role !== "assistant" && (
//           <div style={{ ...styles.message, ...styles.assistantMsg }}>
//             <div style={styles.msgRole}>AI</div>
//             <div style={styles.msgContent}>Thinking...</div>
//           </div>
//         )}
//         <div ref={messagesEndRef} />
//       </div>
//
//       <form onSubmit={handleSend} style={styles.form}>
//         <input
//           type="text"
//           value={input}
//           onChange={(e) => setInput(e.target.value)}
//           placeholder="Ask about your todos..."
//           style={styles.input}
//           disabled={isLoading}
//         />
//         <button type="submit" style={styles.sendBtn} disabled={isLoading}>
//           Send
//         </button>
//       </form>
//     </div>
//   );
// }
//
// const styles: Record<string, React.CSSProperties> = {
//   panel: {
//     background: "#fff",
//     borderRadius: "12px",
//     padding: "1.5rem",
//     boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
//     display: "flex",
//     flexDirection: "column",
//     maxHeight: "600px",
//   },
//   heading: {
//     fontSize: "1.25rem",
//     fontWeight: 600,
//     marginBottom: "0.25rem",
//   },
//   hint: {
//     fontSize: "0.8rem",
//     color: "#888",
//     marginBottom: "1rem",
//   },
//   messages: {
//     flex: 1,
//     overflowY: "auto" as const,
//     marginBottom: "1rem",
//     minHeight: "200px",
//   },
//   message: {
//     padding: "0.75rem",
//     borderRadius: "8px",
//     marginBottom: "0.5rem",
//   },
//   userMsg: {
//     background: "#f0f0f0",
//   },
//   assistantMsg: {
//     background: "#fff7ed",
//     border: "1px solid #fed7aa",
//   },
//   msgRole: {
//     fontSize: "0.7rem",
//     fontWeight: 700,
//     textTransform: "uppercase" as const,
//     color: "#888",
//     marginBottom: "0.25rem",
//   },
//   msgContent: {
//     fontSize: "0.9rem",
//     lineHeight: 1.5,
//     whiteSpace: "pre-wrap" as const,
//   },
//   empty: {
//     textAlign: "center" as const,
//     color: "#999",
//     padding: "2rem 0",
//     fontSize: "0.85rem",
//   },
//   form: {
//     display: "flex",
//     gap: "0.5rem",
//   },
//   input: {
//     flex: 1,
//     padding: "0.6rem 0.75rem",
//     border: "1px solid #ddd",
//     borderRadius: "8px",
//     fontSize: "0.9rem",
//     outline: "none",
//   },
//   sendBtn: {
//     padding: "0.6rem 1.25rem",
//     background: "#6366f1",
//     color: "#fff",
//     border: "none",
//     borderRadius: "8px",
//     fontSize: "0.9rem",
//     fontWeight: 600,
//     cursor: "pointer",
//   },
// };
