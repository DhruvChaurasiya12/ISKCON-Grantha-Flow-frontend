import { useEffect, useState } from "react";
import { User, Mail, Lock, Image, ArrowLeft, Shield, Hash } from "lucide-react";
import axios from "../../api/axios";
import { useContext } from "react";
import { UserContext } from "../../context/UserContext";
import { Copy, Check } from "lucide-react";

export default function EditProfile({ onClose }) {
  const [me, setMe] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { refreshUser } = useContext(UserContext);

  const [copied, setCopied] = useState("");

  const copy = async (value) => {
    await navigator.clipboard.writeText(value);
    setCopied(value);
    setTimeout(() => setCopied(""), 1500);
  };

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    parent_incharge_id: "",
    bank_qr: null,
  });

  /* ===========================
     FETCH PROFILE
  =========================== */
  useEffect(() => {
    axios.get("/auth/me").then((res) => {
      const u = res.data.user;
      setMe(u);
      setForm({
        name: u.name,
        email: u.email,
        password: "",
        parent_incharge_id: u.parent_incharge_id || "",
        bank_qr: null,
      });
    });
  }, []);

  const update = (k, v) => setForm({ ...form, [k]: v });

  /* ===========================
     SUBMIT
  =========================== */
  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const fd = new FormData();
      fd.append("name", form.name);
      fd.append("email", form.email);

      if (form.password) fd.append("password", form.password);
      if (form.parent_incharge_id)
        fd.append("parent_incharge_id", form.parent_incharge_id);
      if (form.bank_qr) fd.append("bank_qr", form.bank_qr);

      await axios.put("/auth/me", fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      // 🔥 CRITICAL LINE
      await refreshUser();

      alert("Profile updated successfully ✅");
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || "Update failed");
    } finally {
      setLoading(false);
    }
  };

  if (!me) return null;

  return (
    <div className="fixed inset-0 z-[999] bg-gray-50 overflow-y-auto">
      <div className="max-w-xl mx-auto p-4">
        {/* HEADER */}
        <div className="flex items-center gap-3 mb-4">
          <button
            onClick={onClose}
            className="p-2 rounded-lg bg-white shadow hover:bg-gray-100"
          >
            <ArrowLeft size={18} />
          </button>

          <h2 className="text-xl font-semibold flex items-center gap-2">
            <Shield size={20} /> Edit Profile
          </h2>
        </div>

        {/* IDENTIFIERS */}
        <div className="bg-white border rounded-xl p-4 text-sm mb-5 space-y-2">
          {/* TEMPLE / USER ID */}
          <div className="flex items-start gap-2 justify-between">
            <div className="flex items-start gap-2">
              <Hash size={16} />
              <span className="break-all">
                <b>Temple ID:</b>{" "}
                {me.role === "TEMPLE_ADMIN" ? me.id : me.temple_id}
              </span>
            </div>

            <button
              onClick={() =>
                copy(me.role === "TEMPLE_ADMIN" ? me.id : me.temple_id)
              }
              className="p-1 text-gray-400 hover:text-indigo-600"
              title="Copy"
            >
              {copied ===
              (me.role === "TEMPLE_ADMIN" ? me.id : me.temple_id) ? (
                <Check size={14} />
              ) : (
                <Copy size={14} />
              )}
            </button>
          </div>

          {/* INCHARGE ID */}
          {me.parent_incharge_id && (
            <div className="flex items-start gap-2 justify-between">
              <div className="flex items-start gap-2">
                <Hash size={16} />
                <span className="break-all">
                  <b>Incharge ID:</b> {me.parent_incharge_id}
                </span>
              </div>

              <button
                onClick={() => copy(me.parent_incharge_id)}
                className="p-1 text-gray-400 hover:text-indigo-600"
                title="Copy"
              >
                {copied === me.parent_incharge_id ? (
                  <Check size={14} />
                ) : (
                  <Copy size={14} />
                )}
              </button>
            </div>
          )}

          <div className="text-xs text-gray-500">
            Role: <b>{me.role}</b>
          </div>
        </div>

        {/* FORM */}
        <form
          onSubmit={submit}
          className="bg-white p-5 rounded-xl shadow space-y-4"
        >
          {error && (
            <div className="text-red-700 bg-red-50 border px-3 py-2 rounded text-sm">
              {error}
            </div>
          )}

          {/* NAME */}
          <div>
            <label className="text-sm font-medium">Name</label>
            <div className="relative mt-1">
              <User
                className="absolute left-3 top-2.5 text-gray-400"
                size={18}
              />
              <input
                value={form.name}
                onChange={(e) => update("name", e.target.value)}
                className="w-full pl-9 py-2 border rounded-lg"
                required
              />
            </div>
          </div>

          {/* EMAIL */}
          <div>
            <label className="text-sm font-medium">Email</label>
            <div className="relative mt-1">
              <Mail
                className="absolute left-3 top-2.5 text-gray-400"
                size={18}
              />
              <input
                type="email"
                value={form.email}
                onChange={(e) => update("email", e.target.value)}
                className="w-full pl-9 py-2 border rounded-lg"
                required
              />
            </div>
          </div>

          {/* PASSWORD */}
          <div>
            <label className="text-sm font-medium">
              New Password{" "}
              <span className="text-xs text-gray-400">(optional)</span>
            </label>
            <div className="relative mt-1">
              <Lock
                className="absolute left-3 top-2.5 text-gray-400"
                size={18}
              />
              <input
                type="password"
                value={form.password}
                onChange={(e) => update("password", e.target.value)}
                className="w-full pl-9 py-2 border rounded-lg"
              />
            </div>
          </div>

          {/* EDIT INCHARGE ID (IF EXISTS) */}
          {me.parent_incharge_id && (
            <div>
              <label className="text-sm font-medium">Parent Incharge ID</label>
              <input
                value={form.parent_incharge_id}
                onChange={(e) => update("parent_incharge_id", e.target.value)}
                className="w-full mt-1 px-3 py-2 border rounded-lg"
              />
            </div>
          )}

          {/* BANK QR */}
          {me.role === "DISTRIBUTOR" && (
            <div>
              <label className="text-sm font-medium">Update Bank QR</label>
              <div className="relative mt-1">
                <Image
                  className="absolute left-3 top-2.5 text-gray-400"
                  size={18}
                />
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => update("bank_qr", e.target.files[0])}
                  className="w-full pl-9 py-2 border rounded-lg"
                />
              </div>
            </div>
          )}

          <button
            disabled={loading}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-lg font-medium"
          >
            {loading ? "Updating..." : "Save Changes"}
          </button>
        </form>
      </div>
    </div>
  );
}
