import { useUIStore } from "../store/uiStore";
import TodoInput from "./TodoInput";
import FilterBar from "./FilterBar";
import TodoList from "./TodoList";
import ThemeToggle from "./ThemeToggle";

function TodoApp() {
  const darkMode = useUIStore((state) => state.darkMode);

  return (
    <div
      className={`${darkMode ? "dark" : "light"} w-full h-full flex-col flex justify-center gap-4 p-6`}
    >
      <h1 className="text-2xl font-bold text-left dark:text-white">Todo App</h1>

      <div className="flex items-center gap-4 justify-between w-full">
        <FilterBar />
        <ThemeToggle />
      </div>

      <TodoInput />

      <TodoList />
    </div>
  );
}

export default TodoApp;
