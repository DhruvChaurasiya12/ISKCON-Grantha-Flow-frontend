import { LayoutDashboard, BookPlus, BookOpenCheck, Users } from "lucide-react";

export default function TempleAdminFooter({ active, setActive }) {
  const btnBase =
    "flex flex-col items-center group transition-all duration-200";

  return (
    <footer className="fixed bottom-0 w-full z-50 bg-white border-t border-gray-200 shadow-lg">
      <div className="flex items-center justify-around h-16">
        {/* --- BOOK DETAILS --- */}
        <button onClick={() => setActive("booklist")} className={btnBase}>
          <div
            className={`p-1.5 rounded-full
              ${
                active === "booklist"
                  ? "bg-gradient-to-br from-indigo-500 to-purple-500 text-white shadow-lg"
                  : "text-gray-500 group-hover:text-indigo-600"
              }`}
          >
            <BookOpenCheck size={22} />
          </div>
          <span className="text-xs text-gray-600">Book Details</span>
        </button>

        {/* --- INDIVIDUAL DATA --- */}
        <button
          onClick={() => setActive("individual-data")}
          className={btnBase}
        >
          <div
            className={`p-1.5 rounded-full
              ${
                active === "individual-data"
                  ? "bg-linear-to-br from-indigo-500 to-purple-500 text-white shadow-lg"
                  : "text-gray-500 group-hover:text-indigo-600"
              }`}
          >
            <Users size={22} />
          </div>
          <span className="text-xs text-gray-600">Individuals</span>
        </button>
        
        {/* --- DASHBOARD --- */}
        <button onClick={() => setActive("dashboard")} className={btnBase}>
          <div
            className={`p-1.5 rounded-full transition-all duration-300
              ${
                active === "dashboard"
                  ? "bg-gradient-to-br from-indigo-500 to-purple-500 text-white shadow-lg"
                  : "text-gray-500 group-hover:text-indigo-600"
              }`}
          >
            <LayoutDashboard size={22} />
          </div>
          <span
            className={`text-xs font-medium ${
              active === "dashboard"
                ? "text-indigo-600 font-semibold"
                : "text-gray-600"
            }`}
          >
            Dashboard
          </span>
        </button>
      </div>
    </footer>
  );
}
