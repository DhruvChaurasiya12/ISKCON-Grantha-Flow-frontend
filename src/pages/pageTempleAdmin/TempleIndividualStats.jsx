import { useEffect, useState } from "react";
import api from "../../api/axios";
import StatsTable from "../../components/graphs/StatsTable";
import { ChevronDown } from "lucide-react";

export default function TempleIndividualStats() {
  const [incharges, setIncharges] = useState([]);
  const [selected, setSelected] = useState(null);

  const [monthRows, setMonthRows] = useState([]);
  const [todayRows, setTodayRows] = useState([]);

  const [loading, setLoading] = useState(false);

  /* =========================
     FETCH INCHARGES
  ========================= */
  useEffect(() => {
    api
      .get("/stats/temple/incharges")
      .then((res) => setIncharges(res.data.incharges));
  }, []);

  /* =========================
     FETCH BOTH TODAY + MONTH
  ========================= */
  async function selectIncharge(incharge) {
    // 🔁 Toggle close
    if (selected?.id === incharge.id) {
      setSelected(null);
      setMonthRows([]);
      setTodayRows([]);
      return;
    }

    setSelected(incharge);
    setLoading(true);

    try {
      const [todayRes, monthRes] = await Promise.all([
        api.get(
          `/stats/incharge/individual/today?incharge_id=${incharge.id}`
        ),
        api.get(
          `/stats/incharge/individual/month?incharge_id=${incharge.id}`
        ),
      ]);

      setTodayRows(todayRes.data.rows);
      setMonthRows(monthRes.data.rows);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-2 py-4 space-y-6">
      <div className="bg-white rounded-2xl shadow p-4">
        <h3 className="font-semibold text-lg mb-3">
          Incharges Under Temple
        </h3>

        <div className="space-y-3">
          {incharges.map((i) => (
            <div key={i.id} className="space-y-3">
              {/* ================= INCHARGE CARD ================= */}
              <button
                onClick={() => selectIncharge(i)}
                className={`w-full p-3 rounded-xl border flex items-center justify-between transition
                  ${
                    selected?.id === i.id
                      ? "bg-indigo-100 border-indigo-400"
                      : "hover:bg-gray-50"
                  }
                `}
              >
                <div className="text-left">
                  <div className="font-semibold">{i.name}</div>
                  <div className="text-xs text-gray-500">INCHARGE</div>
                </div>

                <ChevronDown
                  size={20}
                  className={`transition-transform duration-300
                    ${
                      selected?.id === i.id
                        ? "rotate-180 text-indigo-600"
                        : "text-gray-500"
                    }
                  `}
                />
              </button>

              {/* ================= INLINE STATS ================= */}
              {selected?.id === i.id && (
                <div className="bg-gray-50 rounded-xl border p-4 space-y-6">
                  {loading ? (
                    <div className="text-gray-400 text-sm">
                      Loading…
                    </div>
                  ) : (
                    <>
                      {/* TODAY */}
                      <StatsTable
                        title="Individual Performance — Today"
                        data={todayRows}
                        mode="today"
                      />

                      {/* MONTH */}
                      <StatsTable
                        title="Individual Performance — This Month"
                        data={monthRows}
                        mode="month"
                      />
                    </>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
