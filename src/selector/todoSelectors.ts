import type { Todo } from "../types/todo";
import type { Filter } from "../store/uiStore";

export const selectTotalCount = (todos: Todo[]) => {
  return todos.length;
};

export const selectCompletedCount = (todos: Todo[]) => {
  return todos.filter((todo) => todo.completed).length;
};

export const selectActiveCount = (todos: Todo[]) => {
  return todos.filter((todo) => !todo.completed).length;
};

export const selectFilteredTodos = (todos: Todo[], filter: Filter) => {
  if (filter === "All") {
    return todos;
  }

  if (filter === "Active") {
    return todos.filter((todo) => !todo.completed);
  }

  return todos.filter((todo) => todo.completed);
};
