import { useUIStore } from "../store/uiStore";

function ThemeToggle() {
  const darkMode = useUIStore((state) => state.darkMode);

  const toggleTheme = useUIStore((state) => state.toggleDarkMode);

  return (
    <button
      onClick={toggleTheme}
      className="px-3 py-1 rounded bg-blue-500 text-white dark:bg-blue-500"
    >
      {darkMode ? "Dark Mode" : "Light Mode"}
    </button>
  );
}

export default ThemeToggle;
