import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { useUIStore, type Filter } from "../store/uiStore";

function FilterBar() {
  const filter = useUIStore((state) => state.filter);

  const setFilter = useUIStore((state) => state.setFilter);

  const [open, setOpen] = useState(false);

  const handleSelect = (value: Filter) => {
    setFilter(value);
    setOpen(false);
  };

  return (
    <div className="relative inline-block">
      {/* Button */}
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center px-2.5 gap-2.5 py-1 text-white bg-blue-500 rounded-md hover:bg-blue-600"
      >
        {filter}
        <ChevronDown
          className={
            open ? "rotate-180 transition-transform" : "transition-transform"
          }
          size={18}
        />
      </button>

      {/* Dropdown */}
      {open && (
        <div className="absolute mt-1 w-30 bg-white rounded-md shadow-lg z-10">
          <button
            onClick={() => handleSelect("All")}
            className={`block w-full text-left text-sm px-4 py-2 hover:bg-gray-100 ${
              filter === "All" ? "bg-gray-100 font-semibold" : ""
            }`}
          >
            All
          </button>

          <button
            onClick={() => handleSelect("Active")}
            className={`block w-full text-left text-sm px-4 py-2 hover:bg-gray-100 ${
              filter === "Active" ? "bg-gray-100 font-semibold" : ""
            }`}
          >
            Active
          </button>

          <button
            onClick={() => handleSelect("Completed")}
            className={`block w-full text-left text-sm px-4 py-2 hover:bg-gray-100 ${
              filter === "Completed" ? "bg-gray-100 font-semibold" : ""
            }`}
          >
            Completed
          </button>
        </div>
      )}
    </div>
  );
}

export default FilterBar;
