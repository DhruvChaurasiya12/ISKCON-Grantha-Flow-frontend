import { useContext, useState } from "react";
import Scanner from "../../components/ScannerCopy";
import api from "../../api/axios";
import { addDistribution } from "../../api/distributions";
import { UserContext } from "../../context/UserContext";
import {
  BookOpen,
  Barcode,
  IndianRupee,
  PenLine,
  Calendar,
  Hash,
} from "lucide-react";
import { useEffect } from "react";

export default function DistributionForm({ setScannerLocked }) {
  const [isbn, setIsbn] = useState("");
  const [book, setBook] = useState(null);

  const [quantity, setQuantity] = useState(1);
  const [remarks, setRemarks] = useState("");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));

  const { user, refreshUser } = useContext(UserContext);

  const [gainedPrice, setGainedPrice] = useState(0);
  const [actualPrice, setActualPrice] = useState(0); // ✅ DB price

  useEffect(() => {
    setScannerLocked(true);
  }, []);

  /* ===========================
     FETCH BOOK
  =========================== */
  async function fetchBook(code) {
    try {
      const res = await api.get(
        `/books/by-isbn/${code}?incharge_id=${user.parent_incharge_id}`
      );

      setBook(res.data.book);
      setActualPrice(Number(res.data.book.distribution_price || 0)); // ✅ SET PRICE
    } catch {
      alert("Book not found!");
    }
  }

  async function onScan(code) {
    setIsbn(code);
    await fetchBook(code);
  }

  function resetForm() {
    setBook(null);
    setIsbn("");
    setGainedPrice(0);
    setActualPrice(0);
    setQuantity(1);
    setRemarks("");
    setDate(new Date().toISOString().slice(0, 10));
  }

  /* ===========================
     SUBMIT
  =========================== */
  async function submit(e) {
    e.preventDefault();

    if (!actualPrice) {
      alert("Distribution price not set for this book");
      return;
    }

    const qty = Number(quantity);
    const pricePerBook = Number(actualPrice);
    const requiredAmount = pricePerBook * qty;
    const gained = Number(gainedPrice);

    // +ve → extra donation
    // -ve → deduct from donation balance
    const difference = gained - requiredAmount;

    /* ============================
     1️⃣ MAIN DISTRIBUTION
     (BOOK PRICE IS ALWAYS FULL)
  ============================ */
    const distributionPayload = {
      book_id: book.id,
      quantity: qty,
      date,
      remarks,
      amount: requiredAmount, // ✅ ALWAYS FULL PRICE
      distribution_type: "DISTRIBUTION",
    };

    await addDistribution(distributionPayload);

    /* ============================
     2️⃣ DONATION ADJUSTMENT
  ============================ */
    if (difference !== 0) {
      const donationPayload = {
        amount: difference, // 🔥 SIGNED VALUE
        date,
        remarks:
          difference > 0
            ? "Auto donation (extra collected)"
            : "Auto deduction (shortfall in collection)",
      };

      await addDistribution(donationPayload);
    }

    // 🔥 Sync wallet instantly
    await refreshUser();

    alert("Distribution submitted successfully ✅");
    resetForm();
  }

  return (
    <div className="text-gray-900 w-full h-full bg-transparent py-4">
      <h2 className="text-xl font-bold text-center">
        {book ? "Book Details" : "Scan or Enter ISBN"}
      </h2>

      {!book && (
        <div className="p-2">
          <Scanner
            onScan={onScan}
            onReady={() => setScannerLocked(false)} // ✅ unlock
            onError={() => setScannerLocked(false)}
          />

          <input
            placeholder="Enter ISBN manually"
            value={isbn}
            onChange={(e) => setIsbn(e.target.value)}
            className="w-full mt-4 px-4 py-3 bg-gray-100 border border-gray-300 rounded-xl"
          />

          <button
            onClick={() => fetchBook(isbn)}
            className="w-full mt-3 bg-gradient-to-r from-indigo-600 to-purple-600 py-3 text-white rounded-xl font-semibold"
          >
            Search Book
          </button>
        </div>
      )}

      {book && (
        <div className="p-4">
          {/* BOOK CARD */}
          <div className="relative mb-6">
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-500 opacity-30 blur" />
            <div className="relative bg-white rounded-2xl shadow-xl p-3">
              <div className="flex gap-4 justify-center">
                <div className="w-16 h-20 bg-gray-100 rounded-xl flex items-center justify-center">
                  {book.cover_image_url ? (
                    <img
                      src={book.cover_image_url}
                      alt="cover"
                      className="w-full h-full object-cover rounded-xl"
                    />
                  ) : (
                    <BookOpen className="text-indigo-600" size={28} />
                  )}
                </div>

                <div className="flex-1 text-center">
                  <p className="text-lg font-bold">{book.title}</p>
                  <p className="text-sm text-gray-500">
                    {book.author || "Unknown Author"}
                  </p>
                  <div className="flex justify-center gap-1 text-xs mt-2">
                    <Barcode size={16} />
                    <span>{isbn}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* BANK QR */}
          {user?.bank_qr && (
            <div className="mb-6">
              <div className="relative bg-white rounded-2xl shadow p-4">
                <p className="text-sm font-semibold text-center mb-2">
                  Your Bank QR Code
                </p>
                <div className="flex justify-center">
                  <img
                    src={`${import.meta.env.VITE_API_URL}${user.bank_qr}`}
                    className="w-44 h-44 rounded-xl border p-2"
                  />
                </div>
              </div>
            </div>
          )}

          {/* FORM */}
          <form onSubmit={submit} className="space-y-3">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm flex items-center gap-1">
                  <Hash size={14} /> Quantity
                </label>
                <input
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  className="w-full px-4 py-2 border rounded-xl"
                />
              </div>

              <div>
                <label className="text-sm flex items-center gap-1">
                  <Calendar size={14} /> Date
                </label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full px-4 py-2 border rounded-xl"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm flex items-center gap-1">
                  <IndianRupee size={14} /> Printing Charge
                </label>
                <input
                  disabled
                  value={actualPrice}
                  className="w-full px-4 py-2 bg-gray-200 border rounded-xl"
                />
              </div>

              <div>
                <label className="text-sm flex items-center gap-1">
                  <IndianRupee size={14} /> Laxmi
                </label>
                <input
                  type="number"
                  value={gainedPrice}
                  onChange={(e) => setGainedPrice(e.target.value)}
                  className="w-full px-4 py-2 border rounded-xl"
                />
              </div>
            </div>

            <div>
              <label className="text-sm flex items-center gap-1">
                <PenLine size={14} /> Remarks
              </label>
              <textarea
                value={remarks}
                onChange={(e) => setRemarks(e.target.value)}
                className="w-full px-4 py-3 border rounded-xl"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl text-white font-semibold bg-gradient-to-r from-indigo-600 to-purple-600"
            >
              Submit Distribution
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
