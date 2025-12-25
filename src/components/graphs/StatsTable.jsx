import { useMemo, useState } from "react";

export default function StatsTable({
  title,
  data = [],
  mode = "month", // "today" | "month"
}) {
  const [search, setSearch] = useState("");

  const isToday = mode === "today";

  const filteredData = useMemo(() => {
    if (!search.trim()) return data;
    const q = search.toLowerCase();
    return data.filter((u) =>
      u.name?.toLowerCase().startsWith(q)
    );
  }, [search, data]);

  return (
    <div className="bg-white rounded-xl border p-4 space-y-3">
      {/* ================= HEADER ================= */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <h3 className="font-semibold text-left">{title}</h3>

        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search name…"
          className="
            w-full sm:w-56
            rounded-lg border px-3 py-1.5 text-sm
            text-left
            focus:outline-none focus:ring-2 focus:ring-indigo-400
          "
        />
      </div>

      {/* ================= TABLE ================= */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse table-fixed">
          <thead>
            <tr className="bg-gray-100">
              <th className="p-2 text-left w-[160px]">Name</th>
              <th className="p-2 text-left w-[60px]">Role</th>
              <th className="p-2 text-left w-[70px]">Books</th>
              <th className="p-2 text-left w-[70px]">Points</th>
              <th className="p-2 text-left w-[100px]">Book ₹</th>

              {/* ✅ Donation only for MONTH */}
              {!isToday && (
                <th className="p-2 text-left w-[110px]">
                  Donation ₹
                </th>
              )}

              {/* ✅ Total only for MONTH */}
              {!isToday && (
                <th className="p-2 text-left w-[110px]">
                  Total ₹
                </th>
              )}
            </tr>
          </thead>

          <tbody>
            {filteredData.length === 0 ? (
              <tr>
                <td
                  colSpan={isToday ? 5 : 7}
                  className="p-4 text-left text-gray-400"
                >
                  No matching results
                </td>
              </tr>
            ) : (
              filteredData.map((u) => (
                <tr
                  key={u.user_id}
                  className={`border-t ${
                    u.role === "INCHARGE"
                      ? "bg-indigo-50 font-semibold"
                      : ""
                  }`}
                >
                  <td className="p-2 text-left truncate">
                    {u.name}
                  </td>
                  <td className="p-2 text-left whitespace-nowrap">
                    {u.role == "INCHARGE" ? "I" : "D"}
                  </td>
                  <td className="p-2 text-left">
                    {u.total_books}
                  </td>
                  <td className="p-2 text-left">
                    {u.book_points}
                  </td>
                  <td className="p-2 text-left">
                    ₹{u.book_collection}
                  </td>

                  {/* ✅ Donation only for MONTH */}
                  {!isToday && (
                    <td className="p-2 text-left">
                      ₹{u.donation}
                    </td>
                  )}

                  {/* ✅ Total only for MONTH */}
                  {!isToday && (
                    <td className="p-2 text-left font-semibold text-indigo-600">
                      ₹{u.total}
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
