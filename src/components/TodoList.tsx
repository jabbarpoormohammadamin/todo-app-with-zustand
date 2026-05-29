import { useMemo } from "react";
import { useTodoStore } from "../store/todoStore";
import { useUIStore } from "../store/uiStore";
import TodoItem from "./TodoItem";
import { selectFilteredTodos } from "../selector/todoSelectors";

function TodoList() {
  const todos = useTodoStore((state) => state.todos);
  const filter = useUIStore((state) => state.filter);

  const filteredTodos = useMemo(() => {
    return selectFilteredTodos(todos, filter);
  }, [todos, filter]);

  return (
    <div className="flex flex-col gap-5">
      {filteredTodos.length === 0 ? (
        <p>No todos found.</p>
      ) : (
        filteredTodos.map((todo) => <TodoItem key={todo.id} todo={todo} />)
      )}
    </div>
  );
}

export default TodoList;
