import { useState, useEffect } from "react";
import {
  BookOpen,
  Hash,
  User,
  Globe,
  Calendar,
  Image as ImageIcon,
  Star,
  Layers,
  X,
} from "lucide-react";
import api from "../../api/axios";

export default function BookForm({
  mode = "add",
  initialData = {},
  onSuccess,
  onClose, // ✅ add this
}) {
  const isEdit = mode === "edit";

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    isbn_13: "",
    title: "",
    author: "",
    publisher: "",
    language: "",
    publication_year: "",
    cover_image: null,
    category: "S",
    book_points: 1.0,
  });

  /* ✅ PREFILL (NO UI CHANGE) */
  useEffect(() => {
    if (isEdit && initialData) {
      setForm({
        isbn_13: initialData.isbn_13 || "",
        title: initialData.title || "",
        author: initialData.author || "",
        publisher: initialData.publisher || "",
        language: initialData.language || "",
        publication_year: initialData.publication_year || "",
        cover_image: null,
        category: initialData.category || "S",
        book_points: initialData.book_points || 1.0,
      });
    }
  }, [isEdit, initialData]);

  const update = (k, v) => setForm({ ...form, [k]: v });

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const formData = new FormData();
      Object.entries(form).forEach(([k, v]) => {
        if (v !== null) formData.append(k, v);
      });

      if (isEdit) {
        await api.put(`/books/update/${initialData.id}`, formData);
      } else {
        await api.post("/books/add", formData);
      }

      onSuccess?.();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save book");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 to-purple-100 p-4">
      <div className="w-full max-w-3xl bg-white rounded-2xl shadow-xl px-4 py-6 border border-purple-200">
        <button
          onClick={onClose} // ✅ closes modal
          className="
    absolute top-3 right-3 p-2 rounded-full
    bg-gray-100 hover:bg-red-100 text-gray-600 hover:text-red-600
    transition
  "
          title="Close"
        >
          <X size={18} />
        </button>

        {/* HEADER — UNCHANGED */}
        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto">
            <div className="w-10 h-10 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full flex items-center justify-center">
              <BookOpen className="text-white" size={20} />
            </div>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mt-2">
            {isEdit ? "Edit Book" : "Add New Book"}
          </h1>

          <p className="text-gray-600">Enter book details for distribution</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm text-start">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {!isEdit && (
              <Input
                label="ISBN-13"
                icon={Hash}
                placeholder="978XXXXXXXXXX"
                value={form.isbn_13}
                onChange={(e) => update("isbn_13", e.target.value)}
              />
            )}

            <Input
              label="Book Title"
              icon={BookOpen}
              placeholder="Enter book title"
              value={form.title}
              onChange={(e) => update("title", e.target.value)}
              required
            />

            <Input
              label="Author"
              icon={User}
              placeholder="Author name"
              value={form.author}
              onChange={(e) => update("author", e.target.value)}
            />

            <Input
              label="Publisher"
              icon={User}
              placeholder="Publisher"
              value={form.publisher}
              onChange={(e) => update("publisher", e.target.value)}
            />

            <div className="flex gap-4">
              <Input
                label="Language"
                icon={Globe}
                placeholder="EN / HI"
                value={form.language}
                onChange={(e) => update("language", e.target.value)}
              />

              <Input
                label="Publication Year"
                icon={Calendar}
                type="number"
                placeholder="2024"
                value={form.publication_year}
                onChange={(e) => update("publication_year", e.target.value)}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Select
                label="Book Category"
                icon={Layers}
                value={form.category}
                onChange={(e) => update("category", e.target.value)}
              >
                <option value="MB">Maha Book</option>
                <option value="B">Big</option>
                <option value="M">Medium</option>
                <option value="S">Small</option>
              </Select>

              <Input
                label="Book Points"
                icon={Star}
                type="number"
                step="0.01"
                min="0"
                max="5"
                value={form.book_points}
                onChange={(e) => update("book_points", e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              Book Cover Image
            </label>
            <div className="relative">
              <ImageIcon
                className="absolute left-3 top-2.5 text-gray-400"
                size={20}
              />
              <input
                type="file"
                accept="image/*"
                className="w-full pl-10 pr-4 py-2 border border-purple-300 rounded-lg 
                focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none"
                onChange={(e) => update("cover_image", e.target.files[0])}
              />
            </div>
            <p className="text-xs text-gray-500">Upload JPG/PNG (max 2MB)</p>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 
            hover:opacity-90 disabled:opacity-50 text-white py-2 rounded-lg 
            font-medium shadow-md transition"
          >
            {loading ? "Saving..." : isEdit ? "Update Book" : "Add Book"}
          </button>
        </form>
      </div>
    </div>
  );
}

/* ---------- SAME INPUTS ---------- */

function Input({ label, icon: Icon, ...props }) {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-gray-700 text-start">
        {label}
      </label>
      <div className="relative">
        <Icon className="absolute left-3 top-2.5 text-gray-400" size={20} />
        <input
          {...props}
          className="w-full pl-10 pr-4 py-2 border border-purple-300 rounded-lg 
          focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none"
        />
      </div>
    </div>
  );
}

function Select({ label, icon: Icon, children, ...props }) {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-gray-700">{label}</label>
      <div className="relative">
        <Icon className="absolute left-3 top-2.5 text-gray-400" size={20} />
        <select
          {...props}
          className="w-full pl-10 pr-4 py-2 border border-purple-300 rounded-lg 
          focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none"
        >
          {children}
        </select>
      </div>
    </div>
  );
}
