import { useEffect, useState } from "react";
import axios from "../../api/axios";
import { IndianRupee, Loader2, CheckCircle, BookOpen } from "lucide-react";

export default function ManageBookPrices() {
  const [me, setMe] = useState(null);
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [savingId, setSavingId] = useState(null);
  const [savedId, setSavedId] = useState(null);

  /* ===========================
     Fetch logged in incharge
  ============================ */
  useEffect(() => {
    axios.get("/auth/me").then((res) => {
      setMe(res.data.user);
    });
  }, []);

  /* ===========================
     Fetch Books
  ============================ */
  useEffect(() => {
    if (!me) return;
    loadBooks();
  }, [me]);

  const loadBooks = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`/books/incharge-books/${me.id}`);
      setBooks(res.data.books);
    } catch (err) {
      alert("Failed to load books");
    }
    setLoading(false);
  };

  /* ===========================
     Save Price
  ============================ */
  const updatePrice = async (book_id, price) => {
    setSavingId(book_id);
    setSavedId(null);

    try {
      await axios.post("/books/incharge-books/set-price", {
        incharge_id: me.id,
        book_id,
        distribution_price: price || null,
      });

      setBooks((prev) =>
        prev.map((b) =>
          b.book_id === book_id ? { ...b, distribution_price: price } : b
        )
      );

      setSavedId(book_id);
      setTimeout(() => setSavedId(null), 1500);
    } catch {
      alert("Failed to update price");
    }

    setSavingId(null);
  };

  function resolveBookImage(url) {
    if (!url) return "/placeholder-book.png";
    if (url.startsWith("http://") || url.startsWith("https://")) return url;
    return `${import.meta.env.VITE_API_URL}${url}`;
  }

  if (loading || !me)
    return (
      <div className="flex justify-center py-10 text-gray-500">
        <Loader2 className="animate-spin" /> Loading…
      </div>
    );

  return (
    <div className="p-4 pb-24 max-w-4xl mx-auto">
      <h2 className="text-xl font-bold mb-5 text-indigo-700">
        Manage Book Prices
      </h2>

      <div className="space-y-4">
        {books.map((book) => (
          <div
            key={book.book_id}
            className="flex gap-4 p-4 bg-white rounded-xl shadow border"
          >
            {/* COVER */}
            <div className="w-20 h-20 rounded-lg bg-gray-100 flex items-center justify-center overflow-hidden">
              {book.cover_image_url ? (
                <img
                  src={resolveBookImage(book.cover_image_url)}
                  alt={book.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <BookOpen className="text-gray-400" />
              )}
            </div>

            {/* DETAILS */}
            <div className="flex flex-col w-full">
              <div className="text-left">
                <h3 className="font-semibold text-gray-900">{book.title}</h3>

                <p className="text-sm text-gray-600">
                  {book.author || "Unknown author"}
                </p>

                <p className="text-xs text-gray-500 mt-1">
                  {book.language || "—"} • {book.publisher || "Unknown"} •{" "}
                  {book.publication_year || "—"}
                </p>
              </div>

              {/* PRICE INPUT */}
              <div className="flex items-center gap-2 mt-3 w-full justify-end">
                <IndianRupee size={14} className="text-gray-400" />

                <input
                  type="number"
                  min="0"
                  defaultValue={book.distribution_price || ""}
                  onBlur={(e) => updatePrice(book.book_id, e.target.value)}
                  className="border rounded-lg px-3 py-1.5 text-sm w-28
                             focus:ring-2 focus:ring-indigo-500"
                />

                {/* STATUS ICON */}
                {savingId === book.book_id && (
                  <Loader2 size={16} className="animate-spin text-indigo-600" />
                )}

                {savedId === book.book_id && (
                  <CheckCircle size={16} className="text-green-600" />
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
