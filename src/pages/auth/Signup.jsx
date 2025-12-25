import { useState } from "react";
import { User, Mail, Lock, Hash, Crown, Image } from "lucide-react";
import axios from "../../api/axios";
import { useNavigate, Link } from "react-router-dom";

export default function Signup() {
  const [role, setRole] = useState("DISTRIBUTOR");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    temple_id: "",
    parent_incharge_id: "",
    bank_qr: null, // ✅ NEW
  });

  const update = (k, v) => setForm({ ...form, [k]: v });

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    // ✅ normalize email
    const email = form.email.trim().toLowerCase();

    // ✅ password validation
    if (form.password.length < 8 || form.password.length > 15) {
      setError("Password must be between 8 and 15 characters");
      setLoading(false);
      return;
    }

    // ✅ distributor QR validation
    if (role === "DISTRIBUTOR" && !form.bank_qr) {
      setError("Bank QR code is required for distributors");
      setLoading(false);
      return;
    }

    try {
      const formData = new FormData();

      formData.append("name", form.name.trim());
      formData.append("email", email); // 🔥 lowercase enforced
      formData.append("password", form.password);
      formData.append("role", role);
      formData.append("temple_id", form.temple_id.trim());

      if (role === "DISTRIBUTOR") {
        formData.append("parent_incharge_id", form.parent_incharge_id.trim());
        formData.append("bank_qr", form.bank_qr);
      }

      await axios.post("/auth/register", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      navigate("/");
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 to-purple-100 p-4">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl px-4 py-6 border border-purple-200">
        {/* LOGO */}
        <div className="text-center mb-4">
          <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto">
            <div className="w-10 h-10 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full flex items-center justify-center">
              <span className="text-white text-lg font-bold">I</span>
            </div>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">
            Create Your Account
          </h1>
          <p className="text-gray-600">Join the ISKCON distribution platform</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {/* Full Name */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Full Name
              </label>
              <div className="relative">
                <User
                  className="absolute left-3 top-2.5 text-gray-400"
                  size={20}
                />
                <input
                  type="text"
                  placeholder="Enter your full name"
                  className="w-full pl-10 pr-4 py-2 border border-purple-300 rounded-lg 
                  focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none text-gray-900"
                  value={form.name}
                  onChange={(e) => update("name", e.target.value)}
                  required
                />
              </div>
            </div>

            {/* Email */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Email Address
              </label>
              <div className="relative">
                <Mail
                  className="absolute left-3 top-2.5 text-gray-400"
                  size={20}
                />
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full pl-10 pr-4 py-2 border border-purple-300 rounded-lg
                  focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none text-gray-900"
                  value={form.email}
                  onChange={(e) => update("email", e.target.value)}
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Password
              </label>
              <div className="relative">
                <Lock
                  className="absolute left-3 top-2.5 text-gray-400"
                  size={20}
                />
                <input
                  type="password"
                  placeholder="Create a password"
                  className="w-full pl-10 pr-4 py-2 border border-purple-300 rounded-lg 
                  focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none text-gray-900"
                  value={form.password}
                  onChange={(e) => update("password", e.target.value)}
                  required
                />
              </div>
            </div>

            {/* Temple ID */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Temple UUID
              </label>
              <div className="relative">
                <Hash
                  className="absolute left-3 top-2.5 text-gray-400"
                  size={20}
                />
                <input
                  type="text"
                  placeholder="Enter temple UUID"
                  className="w-full pl-10 pr-4 py-2 border border-purple-300 rounded-lg 
                  focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none text-gray-900"
                  value={form.temple_id}
                  onChange={(e) => update("temple_id", e.target.value)}
                  required
                />
              </div>
            </div>

            {/* Role Selection */}
            <div className="space-y-2 md:col-span-2">
              <label className="block text-sm font-medium text-gray-700">
                Your Role
              </label>
              <div className="grid grid-cols-2 gap-4">
                {["DISTRIBUTOR", "INCHARGE"].map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRole(r)}
                    className={`py-2 px-4 rounded-lg border text-sm font-medium transition-all
                      ${
                        role === r
                          ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white border-purple-600 shadow"
                          : "border-purple-300 text-gray-700 hover:bg-purple-50"
                      }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            {/* Parent Incharge ID */}
            {role === "DISTRIBUTOR" && (
              <>
                <div className="space-y-2 md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Parent Incharge UUID
                  </label>
                  <div className="relative">
                    <Crown
                      className="absolute left-3 top-2.5 text-gray-400"
                      size={20}
                    />
                    <input
                      type="text"
                      placeholder="Enter parent incharge UUID"
                      className="w-full pl-10 pr-4 py-2 border border-purple-300 rounded-lg 
                    focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none text-gray-900"
                      value={form.parent_incharge_id}
                      onChange={(e) =>
                        update("parent_incharge_id", e.target.value)
                      }
                      required
                    />
                  </div>
                </div>
                {/* 🔹 BANK QR UPLOAD */}
                <div className="space-y-2 md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Upload Bank QR Code
                  </label>
                  <div className="relative">
                    <Image
                      className="absolute left-3 top-2.5 text-gray-400"
                      size={20}
                    />
                    <input
                      type="file"
                      accept="image/*"
                      className="w-full pl-10 pr-4 py-2 border border-purple-300 rounded-lg 
                  focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none text-gray-900"
                      onChange={(e) => update("bank_qr", e.target.files[0])}
                      required
                    />
                  </div>
                  <p className="text-xs text-gray-500">
                    Please upload your bank payment QR code (PNG/JPG)
                  </p>
                </div>
              </>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:opacity-90 
            disabled:opacity-50 disabled:cursor-not-allowed text-white py-2 rounded-lg font-medium shadow-md transition"
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>
        </form>

        <div className="mt-4 pt-2 border-t border-gray-200">
          <p className="text-center text-gray-600 text-sm">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-medium text-purple-600 hover:text-purple-700"
            >
              Login here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
