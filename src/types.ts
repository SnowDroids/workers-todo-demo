export interface Todo {
  id: string;
  title: string;
  completed: boolean;
  created_at: string;
  updated_at: string;
}

export interface Message {
  role: "user" | "assistant" | "system";
  content: string;
}
