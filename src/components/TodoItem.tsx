import { useState } from "react";
import { useTodoStore } from "../store/todoStore";
import type { Todo } from "../types/todo";
import { Trash2 } from "lucide-react";
import { SquarePen } from "lucide-react";
import { CircleCheck } from "lucide-react";
import { CircleX } from "lucide-react";

type Props = {
  todo: Todo;
};

function TodoItem({ todo }: Props) {
  const toggleTodo = useTodoStore((state) => state.toggleTodo);
  const removeTodo = useTodoStore((state) => state.removeTodo);
  const editTodo = useTodoStore((s) => s.editTodo);

  const [editing, setEditing] = useState(false);
  const [newTitle, setNewTitle] = useState(todo.title);

  const handleSave = () => {
    if (!newTitle.trim()) return;

    editTodo(todo.id, newTitle.trim());
    setEditing(false);
  };

  return (
    <div className="flex gap-2.5 items-center justify-center">
      <input
        className={`appearance-none ${editing ? "w-[22.5px] h-[15.5px]" : "w-5 h-4"} border dark:border-white rounded-full checked:bg-blue-500`}
        type="checkbox"
        checked={todo.completed}
        onChange={() => toggleTodo(todo.id)}
      />

      {editing ? (
        <>
          <input
            className="bg-gray-100 w-full text-lg rounded-sm pl-2"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
          />

          <button onClick={handleSave}>
            <CircleCheck
              size={20}
              className="text-green-500 dark:text-green-400"
            />
          </button>

          <button onClick={() => setEditing(false)}>
            <CircleX
              size={20}
              className="text-orange-500 dark:text-orange-400"
            />
          </button>
        </>
      ) : (
        <>
          <span
            className="w-full text-lg dark:text-white"
            style={{
              textDecoration: todo.completed ? "line-through" : "none",
            }}
          >
            {todo.title}
          </span>

          <button onClick={() => setEditing(true)}>
            <SquarePen size={20} className="text-blue-500 dark:text-blue-400" />
          </button>
        </>
      )}

      <button onClick={() => removeTodo(todo.id)}>
        <Trash2 size={20} className="text-red-500 dark:text-red-400" />
      </button>
    </div>
  );
}

export default TodoItem;
