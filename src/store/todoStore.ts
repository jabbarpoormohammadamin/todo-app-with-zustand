import { persist } from "zustand/middleware";
import type { Todo } from "../types/todo";
import { create } from "zustand";

type TodoStore = {
  todos: Todo[];
  addTodo: (title: string) => void;
  removeTodo: (id: string) => void;
  toggleTodo: (id: string) => void;
  editTodo: (id: string, title: string) => void;
};

export const useTodoStore = create<TodoStore>()(
  persist(
    (set) => ({
      todos: [],
      addTodo: (title) => {
        const newTodo = {
          id: crypto.randomUUID(),
          title,
          completed: false,
          createdAt: Date.now(),
        };
        set((state) => ({
          todos: [...state.todos, newTodo],
        }));
      },
      removeTodo: (id) => {
        set((state) => ({
          todos: state.todos.filter((todo) => todo.id !== id),
        }));
      },
      toggleTodo: (id) => {
        set((state) => ({
          todos: state.todos.map((todo) =>
            todo.id === id ? { ...todo, completed: !todo.completed } : todo,
          ),
        }));
      },
      editTodo: (id, title) => {
        set((state) => ({
          todos: state.todos.map((todo) =>
            todo.id === id ? { ...todo, title } : todo,
          ),
        }));
      },
    }),
    { name: "todo-storage" },
  ),
);
