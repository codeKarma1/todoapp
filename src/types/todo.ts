// src/types/todo.ts
export interface Todo {
  userId?: number; // optional if not always used
  id: number;
  title: string;
  completed: boolean;
}
import { Todo } from "./todo";

export const fetchTodos = async (): Promise<Todo[]> => {
  const res = await fetch("https://jsonplaceholder.typicode.com/todos");
  if (!res.ok) throw new Error("Failed to fetch todos");
  return res.json();
};

export const fetchTodo = async (id?: string): Promise<Todo> => {
  if (!id) throw new Error("No ID provided");
  const res = await fetch(`https://jsonplaceholder.typicode.com/todos/${id}`);
  if (!res.ok) throw new Error("Failed to fetch todo");
  return res.json();
};
