import { useEffect, useState, useContext } from "react";
import api from "../../api/axios";
import { UserContext } from "../../context/UserContext";

import StatCard from "../../components/graphs/StatCard";
import StatsTable from "../../components/graphs/StatsTable";
import CategoryDistributionChart from "../../components/graphs/CategoryDistributionChart";

import {
  DailyPointsChart,
  MonthlyStatsChart,
  TopBooksChart,
  RankingChart,
  MyMonthlyDailyChart,
} from "../../components/graphs/Charts";

export default function Dashboard() {
  const { user, refreshUser } = useContext(UserContext);
  const role = user.role;

  /* ================= ROLE FLAGS ================= */
  const isDistributor = role === "DISTRIBUTOR";
  const isIncharge = role === "INCHARGE";
  const isTempleAdmin = role === "TEMPLE_ADMIN";

  /* ================= STATE ================= */
  const [myStats, setMyStats] = useState({});
  const [aggStats, setAggStats] = useState({});

  const [daily, setDaily] = useState([]);
  const [monthly, setMonthly] = useState([]);
  const [topBooks, setTopBooks] = useState([]);
  const [ranking, setRanking] = useState([]);

  const [myMonthlyDaily, setMyMonthlyDaily] = useState([]);
  const [todayUsers, setTodayUsers] = useState([]);
  const [monthUsers, setMonthUsers] = useState([]);
  const [categoryData, setCategoryData] = useState([]);

  /* ================= DONATION SUBMIT ================= */
  const handleSubmitDonation = async () => {
    if (!aggStats.total_donations) return;

    const confirmed = confirm(
      "Confirm: You have submitted this amount to the temple admin?"
    );
    if (!confirmed) return;

    try {
      await api.post("/stats/incharge/submit-donation");

      await refreshUser();
      const res = await api.get("/stats/aggregated");
      setAggStats(res.data.stats);
    } catch (err) {
      console.error(err);
      alert("Failed to submit donation");
    }
  };

  /* ================= FETCH DATA ================= */
  useEffect(() => {
    if (!user) return;

    /* ---------- MY STATS ---------- */
    if (isDistributor || isIncharge) {
      api.get("/stats/my").then((r) => setMyStats(r.data.stats));

      api
        .get("/stats/my/daily-book-points")
        .then((r) => setMyMonthlyDaily(r.data.daily));
    }

    /* ---------- INCHARGE TABLES ---------- */
    if (isIncharge) {
      api
        .get("/stats/incharge/individual/today")
        .then((r) => setTodayUsers(r.data.rows));

      api
        .get("/stats/incharge/individual/month")
        .then((r) => setMonthUsers(r.data.rows));
    }

    /* ---------- AGGREGATED SUMMARY ---------- */
    if (isIncharge || isTempleAdmin) {
      api.get("/stats/aggregated").then((r) => setAggStats(r.data.stats));

      api.get("/stats/category-wise").then((r) => setCategoryData(r.data.data));
    }

    /* ---------- COMMON CHARTS ---------- */
    api
      .get("/stats/aggregated/daily-book-points")
      .then((r) => setDaily(r.data.daily));

    api
      .get("/stats/aggregated/monthly")
      .then((r) => setMonthly(r.data.monthly));

    api
      .get("/stats/aggregated/top-books")
      .then((r) => setTopBooks(r.data.books));

    api.get("/stats/ranking").then((r) => setRanking(r.data.ranking));
  }, [user]);

  /* ================= RENDER ================= */
  return (
    <div className="min-h-screen bg-transparent text-gray-900">
      <div className="max-w-7xl mx-auto px-2 py-4 space-y-6">
        {/* ================= INCHARGE DONATION ================= */}
        {isIncharge && (
          <div className="rounded-xl p-4 bg-linear-to-r from-indigo-700 to-purple-700 text-white shadow-md">
            <div className="flex justify-between items-center gap-4">
              <div>
                <h2 className="text-lg font-semibold">Total Donation</h2>
                <p className="text-sm opacity-90">
                  From all distributors under you
                </p>
              </div>

              <div className="flex items-center gap-4">
                <div className="text-3xl font-bold">
                  ₹{aggStats.total_donations || 0}
                </div>

                <button
                  disabled={!aggStats.total_donations}
                  onClick={handleSubmitDonation}
                  className="px-4 py-2 bg-white text-indigo-600 font-semibold rounded-lg
                             hover:bg-indigo-100 disabled:opacity-50"
                >
                  Submit
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ================= USER FUND ================= */}
        {(isDistributor || isIncharge) && (
          <div
            className={`rounded-xl p-4 text-white shadow-md ${
              user.donation_balance >= 0
                ? "bg-linear-to-r from-emerald-400 to-green-600"
                : "bg-linear-to-r from-rose-400 to-red-600"
            }`}
          >
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-semibold">My Remaining Fund</h2>
              <div className="text-3xl font-bold">₹{user.donation_balance}</div>
            </div>
          </div>
        )}

        {/* ================= MY STATS ================= */}
        {(isDistributor || isIncharge) && (
          <div className="rounded-3xl bg-white/70 backdrop-blur shadow-md p-2 space-y-3">
            <h3 className="text-lg font-semibold text-indigo-700">
              My Stats{" "}
              <span className="ml-2 text-xs bg-indigo-100 px-2 py-0.5 rounded-full">
                Today
              </span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <StatCard title="Books Distributed" value={myStats.total_books} />
              <StatCard title="Book Points" value={myStats.total_book_points} />
              <StatCard
                title="Collection ₹"
                value={myStats.total_book_collection}
              />
            </div>

            <MyMonthlyDailyChart data={myMonthlyDaily} />
          </div>
        )}

        {/* ================= AGGREGATED STATS ================= */}
        {(isIncharge || isTempleAdmin) && (
          <div className="rounded-3xl bg-white/70 backdrop-blur shadow-md p-2 space-y-3">
            <h3 className="text-lg font-semibold text-purple-700">
              Aggregated Stats
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <StatCard title="Total Books" value={aggStats.total_books} />
              <StatCard
                title="Book Points"
                value={aggStats.total_book_points}
              />
              <StatCard
                title="Collection ₹"
                value={aggStats.total_book_collection}
              />
            </div>
          </div>
        )}

        {/* ================= INCHARGE TABLES ================= */}
        {isIncharge && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <StatsTable
              title="Individual Performance — Today"
              data={todayUsers}
              mode="today"
            />

            <StatsTable
              title="Individual Performance — This Month"
              data={monthUsers}
              mode="month"
            />
          </div>
        )}

        {/* ================= OVERVIEW ================= */}
        <div className="rounded-3xl bg-white/80 backdrop-blur shadow-lg p-2 space-y-3">
          <h3 className="text-xl font-bold text-center">
            Performance Overview
          </h3>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <DailyPointsChart data={daily} />
            {(isIncharge || isTempleAdmin) && (
              <CategoryDistributionChart data={categoryData} />
            )}
            <MonthlyStatsChart data={monthly} />
            <TopBooksChart data={topBooks} />
          </div>
          <div className="grid grid-cols-1 mt-6">
            <RankingChart data={ranking} />
          </div>
        </div>
      </div>
    </div>
  );
}
