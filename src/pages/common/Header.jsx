import { useState, useEffect, useContext } from "react";
import { User, LogOut, Pencil } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../../context/UserContext.jsx";
import EditProfile from "./EditProfile.jsx";

const Header = () => {
  const [showDropdown, setShowDropdown] = useState(false);
  const [showEditProfile, setShowEditProfile] = useState(false);

  const { user, logout } = useContext(UserContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (!e.target.closest(".user-dropdown")) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  /* ===========================
     SHOW EDIT PROFILE
  =========================== */
  if (showEditProfile) {
    return <EditProfile onClose={() => setShowEditProfile(false)} />;
  }

  return (
    <header className="sticky top-0 z-50 bg-white border-b shadow-sm">
      <div className="flex items-center justify-between h-16 p-2">
        {/* BRAND */}
        <div className="flex items-center gap-2">
          {/* Logo */}
          <img
            src="/logo.webp"
            alt="Grantha Flow Logo"
            className="h-10 w-10 rounded-lg object-contain"
          />

          {/* Text */}
          <div className="leading-tight">
            <h1 className="text-lg sm:text-xl font-bold text-gray-900 tracking-wide">
              ISKCON Grantha Flow
            </h1>
            <p className="text-[11px] sm:text-xs text-gray-500">
              Serving Śrīla Prabhupāda’s mission digitally
            </p>
          </div>
        </div>

        {/* USER MENU */}
        <div className="relative user-dropdown">
          <button
            onClick={() => setShowDropdown(!showDropdown)}
            className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center"
          >
            <User size={18} className="text-white" />
          </button>

          {showDropdown && (
            <div className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-lg border z-50">
              <div className="px-4 py-3 border-b">
                <p className="text-sm font-medium">{user?.name}</p>
                <p className="text-xs text-gray-500 truncate">{user?.email}</p>
                <span className="inline-block mt-2 text-xs bg-amber-100 text-amber-800 px-2 py-0.5 rounded">
                  {user?.role}
                </span>
              </div>

              <button
                onClick={() => {
                  setShowDropdown(false);
                  setShowEditProfile(true);
                }}
                className="flex items-center w-full px-4 py-2 text-sm hover:bg-gray-50"
              >
                <Pencil size={16} className="mr-3" />
                Edit Profile
              </button>

              <button
                onClick={handleLogout}
                className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50"
              >
                <LogOut size={16} className="mr-3" />
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
