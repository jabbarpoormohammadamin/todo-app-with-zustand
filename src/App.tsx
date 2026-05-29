import TodoApp from "./components/TodoApp";
import "./index.css";
import { useUIStore } from "./store/uiStore";

function App() {
  const darkMode = useUIStore((state) => state.darkMode);

  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="flex-center h-screen bg-gray-100 dark:bg-gray-900">
        <div className="flex-center w-100 mx-auto bg-white dark:bg-gray-700 rounded-lg shadow-lg">
          <TodoApp />
        </div>
      </div>
    </div>
  );
}

export default App;
