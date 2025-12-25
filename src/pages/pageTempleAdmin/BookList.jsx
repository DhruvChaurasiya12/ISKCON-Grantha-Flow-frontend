import { useEffect, useState } from "react";
import api from "../../api/axios";
import BookForm from "./BookForm";
import { Pencil, Plus } from "lucide-react";

export default function BooksList() {
  const [books, setBooks] = useState([]);
  const [selectedBook, setSelectedBook] = useState(null);
  const [showAdd, setShowAdd] = useState(false);

  useEffect(() => {
    fetchBooks();
  }, []);

  async function fetchBooks() {
    const res = await api.get("/books/all");
    setBooks(res.data.books);
  }

  function resolveBookImage(url) {
    if (!url) return "/placeholder-book.png";
    if (url.startsWith("http://") || url.startsWith("https://")) return url;
    return `${import.meta.env.VITE_API_URL}${url}`;
  }

  return (
    <div className="px-2 py-4 space-y-4">
      <h1 className="text-2xl font-bold text-gray-800">📚 All Books</h1>

      {/* ✅ ADD BOOK CARD */}
      <div
        onClick={() => setShowAdd(true)}
        className="cursor-pointer flex items-center gap-4
                   bg-gradient-to-r from-indigo-50 to-purple-50
                   border-2 border-dashed border-indigo-300
                   rounded-xl p-4 hover:bg-indigo-100 transition justify-center"
      >
        <div className="w-12 h-12 rounded-full bg-indigo-600 text-white flex items-center justify-center">
          <Plus size={22} />
        </div>
        <div className="text-start">
          <h2 className="text-lg font-semibold text-gray-800">Add Book</h2>
          <p className="text-sm text-gray-600">
            Click to add a new book to the database
          </p>
        </div>
      </div>

      {/* BOOK LIST */}
      <div className="grid grid-cols-1 gap-4">
        {books.map((book) => (
          <div
            key={book.id}
            className="relative flex bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden"
          >
            {/* Edit Icon */}
            <button
              onClick={() => setSelectedBook(book)}
              className="absolute top-3 right-3 p-2 rounded-full
                         bg-gray-100 text-gray-600
                         hover:bg-indigo-100 hover:text-indigo-600
                         transition"
              title="Edit book"
            >
              <Pencil size={16} />
            </button>

            {/* Book Image */}
            <img
              src={resolveBookImage(book.cover_image_url)}
              alt={book.title}
              className="w-22 h-30 object-cover rounded-l-2xl border-r"
              loading="lazy"
            />

            {/* Details */}
            <div className="flex-1 p-4 pr-12 space-y-1">
              <h3
                className="
                  font-semibold text-lg text-gray-900
                  line-clamp-1 sm:line-clamp-1
                "
              >
                {book.title}
              </h3>

              {book.author && (
                <p
                  className="
    text-sm text-gray-600
    line-clamp-1
  "
                >
                  {book.author}
                </p>
              )}

              <div className="flex items-center gap-4 text-sm pt-2">
                <span className="px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 font-medium">
                  {book.category}
                </span>

                <span className="text-gray-700">
                  ⭐ <b>{book.book_points}</b> pts
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ADD BOOK MODAL */}
      {showAdd && (
        <div className="fixed inset-0 bg-black/40 z-50 overflow-y-auto pb-16">
          <div className="max-h-[screen-16] flex items-center justify-center">
            <BookForm
              mode="add"
              onSuccess={() => {
                fetchBooks();
                setShowAdd(false); // ✅ close after save
              }}
              onClose={() => setShowAdd(false)} // ✅ close on ❌
            />
          </div>
        </div>
      )}

      {/* EDIT BOOK MODAL */}
      {selectedBook && (
        <div className="fixed inset-0 bg-black/40 z-50 overflow-y-auto pb-16">
          <div className="max-h-[screen-16] flex items-center justify-center">
            <BookForm
              mode="edit"
              initialData={selectedBook}
              onSuccess={() => {
                fetchBooks();
                setSelectedBook(null); // ✅ close after save
              }}
              onClose={() => setSelectedBook(null)} // ✅ close on ❌
            />
          </div>
        </div>
      )}
    </div>
  );
}
