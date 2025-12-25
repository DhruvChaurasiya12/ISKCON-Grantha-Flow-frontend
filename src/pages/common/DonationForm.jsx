import { useState } from "react";
import api from "../../api/axios";
import { IndianRupee, Calendar, HandHeart, X } from "lucide-react";
import { useContext } from "react";
import { UserContext } from "../../context/UserContext";

export default function DonationForm({ hide }) {
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));

  const { refreshUser } = useContext(UserContext);

  async function submit(e) {
    e.preventDefault();

    await api.post("/distributions", { amount, date });

    // 🔥 THIS IS THE FIX
    await refreshUser();

    setAmount("");
    setDate(new Date().toISOString().slice(0, 10));

    alert("Donation submitted!");
  }

  return (
    <div className="w-full h-full flex items-center justify-center bg-transparent flex-col px-2 py-4">
      <div className="flex items-center gap-2  justify-center">
        <div className="w-8 h-8 rounded-xl bg-indigo-100 flex items-center justify-center">
          <HandHeart className="text-indigo-600" size={26} />
        </div>
        <h2 className="text-xl font-bold text-gray-800">Add Donation</h2>
      </div>
      <form onSubmit={submit} className="w-full">
        {/* HEADER */}

        {/* AMOUNT */}
        <div className="flex flex-col mb-4">
          <label className="text-sm font-semibold text-gray-700 flex items-center gap-1">
            <IndianRupee size={14} /> Laxmi
          </label>
          <input
            placeholder="Enter donation amount"
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="mt-1 px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-gray-900
              focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            required
          />
        </div>

        {/* DATE */}
        <div className="flex flex-col mb-4">
          <label className="text-sm font-semibold text-gray-700 flex items-center gap-1">
            <Calendar size={14} /> Date
          </label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="mt-1 px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl 
              focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-gray-900"
            required
          />
        </div>

        {/* SUBMIT BUTTON */}
        <button
          type="submit"
          className="w-full py-3.5 rounded-xl text-white font-semibold 
            bg-gradient-to-r from-indigo-600 to-purple-600 hover:opacity-95 
             transition active:scale-[0.98] mt-4"
        >
          Submit Donation
        </button>
      </form>
    </div>
  );
}
