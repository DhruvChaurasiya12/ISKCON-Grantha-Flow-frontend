import {
  ClipboardCheck,
  LayoutDashboard,
  ScanBarcode,
  HeartHandshake,
  IndianRupee,
} from "lucide-react";

export default function InchargeFooter({ active, setActive, scannerLocked }) {
  const isLocked = scannerLocked && active === "distribution";

  const btnBase =
    "flex flex-col items-center group transition-all duration-200";
  const disabled = "opacity-40 pointer-events-none";

  return (
    <footer className="fixed bottom-0 w-full z-50 bg-white border-t border-gray-200 shadow-lg">
      <div className="flex items-center justify-around h-16">

        {/* --- DISTRIBUTION TAB (always allowed) --- */}
        <button
          onClick={() => setActive("distribution")}
          className={btnBase}
        >
          <div
            className={`p-1.5 rounded-full transition-all duration-300
              ${
                active === "distribution"
                  ? "bg-linear-to-br from-indigo-500 to-purple-500 text-white shadow-lg"
                  : "text-gray-500 group-hover:text-indigo-600"
              }`}
          >
            <ScanBarcode size={22} />
          </div>
          <span
            className={`text-xs font-medium ${
              active === "distribution"
                ? "text-indigo-600 font-semibold"
                : "text-gray-600"
            }`}
          >
            Distribution
          </span>
        </button>

        {/* --- DONATION TAB --- */}
        <button
          onClick={() => setActive("donation")}
          className={`${btnBase} ${isLocked ? disabled : ""}`}
        >
          <div
            className={`p-1.5 rounded-full
              ${
                active === "donation"
                  ? "bg-linear-to-br from-indigo-500 to-purple-500 text-white shadow-lg"
                  : "text-gray-500 group-hover:text-indigo-600"
              }`}
          >
            <HeartHandshake size={22} />
          </div>
          <span className="text-xs text-gray-600">Donation</span>
        </button>

        {/* --- VERIFICATION TAB --- */}
        <button
          onClick={() => setActive("verification")}
          className={`${btnBase} ${isLocked ? disabled : ""}`}
        >
          <div
            className={`p-1.5 rounded-full
              ${
                active === "verification"
                  ? "bg-linear-to-br from-indigo-500 to-purple-500 text-white shadow-lg"
                  : "text-gray-500 group-hover:text-indigo-600"
              }`}
          >
            <ClipboardCheck size={22} />
          </div>
          <span className="text-xs text-gray-600">Verification</span>
        </button>

        {/* --- PRICES TAB --- */}
        <button
          onClick={() => setActive("manage-books")}
          className={`${btnBase} ${isLocked ? disabled : ""}`}
        >
          <div
            className={`p-1.5 rounded-full
              ${
                active === "manage-books"
                  ? "bg-linear-to-br from-indigo-500 to-purple-500 text-white shadow-lg"
                  : "text-gray-500 group-hover:text-indigo-600"
              }`}
          >
            <IndianRupee size={22} />
          </div>
          <span className="text-xs text-gray-600">Prices</span>
        </button>

        {/* --- DASHBOARD TAB --- */}
        <button
          onClick={() => setActive("dashboard")}
          className={`${btnBase} ${isLocked ? disabled : ""}`}
        >
          <div
            className={`p-1.5 rounded-full
              ${
                active === "dashboard"
                  ? "bg-linear-to-br from-indigo-500 to-purple-500 text-white shadow-lg"
                  : "text-gray-500 group-hover:text-indigo-600"
              }`}
          >
            <LayoutDashboard size={22} />
          </div>
          <span className="text-xs text-gray-600">Dashboard</span>
        </button>
      </div>
    </footer>
  );
}
