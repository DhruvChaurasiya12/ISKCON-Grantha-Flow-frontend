// components/graphs/Charts.jsx
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  CartesianGrid,
  Cell,
} from "recharts";

/* =========================
   FORMATTERS
========================= */

const formatDay = (date) =>
  new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
  });

const formatMonth = (date) =>
  new Date(date).toLocaleDateString("en-IN", {
    month: "short",
    year: "numeric",
  });

const tooltipStyle = {
  backgroundColor: "#ffffff",
  borderRadius: "12px",
  border: "1px solid #e5e7eb",
  boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
};

const EmptyState = ({ text }) => (
  <div className="h-[250px] flex items-center justify-center text-gray-400 text-sm">
    {text}
  </div>
);

/* =========================
   GRADIENT DEF
========================= */

const GradientDef = ({ id }) => (
  <defs>
    <linearGradient id={id} x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stopColor="#4f46e5" /> {/* indigo-600 */}
      <stop offset="100%" stopColor="#7c3aed" /> {/* purple-600 */}
    </linearGradient>
  </defs>
);

/* =========================
   DAILY BOOK POINTS
========================= */

export const DailyPointsChart = ({ data = [] }) => {
  if (!data.length) return <EmptyState text="No daily data available" />;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 sm:p-5">
      <h3 className="font-semibold text-gray-800 mb-4">Combined Book Points</h3>

      <ResponsiveContainer width="100%" height={260}>
        <LineChart data={data}>
          <GradientDef id="dailyGradient" />
          <XAxis dataKey="date" tickFormatter={formatDay} />
          <YAxis allowDecimals={false} />
          <Tooltip labelFormatter={formatDay} contentStyle={tooltipStyle} />
          <Line
            type="monotone"
            dataKey="daily_points"
            stroke="url(#dailyGradient)"
            strokeWidth={3}
            dot={{ r: 4, fill: "#4f46e5" }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

/* =========================
   MONTHLY STATS
========================= */

export const MonthlyStatsChart = ({ data = [] }) => {
  if (!data.length) return <EmptyState text="No monthly data available" />;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 sm:p-5">
      <h3 className="font-semibold text-gray-800 mb-4">
        Monthly Book Points (Incharge)
      </h3>

      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={data}>
          <GradientDef id="monthlyGradient" />
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" tickFormatter={formatMonth} />
          <YAxis allowDecimals={false} />
          <Tooltip labelFormatter={formatMonth} contentStyle={tooltipStyle} />
          <Bar
            dataKey="total_points"
            fill="url(#monthlyGradient)"
            radius={[8, 8, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

/* =========================
   TOP BOOKS
========================= */

export const TopBooksChart = ({ data = [] }) => {
  if (!data.length) return <EmptyState text="No book data available" />;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 sm:p-5">
      <h3 className="font-semibold text-gray-800 mb-4">Top Books</h3>

      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={data} layout="vertical">
          <GradientDef id="topBooksGradient" />
          <XAxis type="number" allowDecimals={false} />
          <YAxis
            dataKey="title"
            type="category"
            width={140}
            tick={{ fontSize: 12 }}
          />
          <Tooltip contentStyle={tooltipStyle} />
          <Bar
            dataKey="qty"
            fill="url(#topBooksGradient)"
            radius={[0, 8, 8, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

/* =========================
   RANKING
========================= */

export const RankingChart = ({ data = [] }) => {
  if (!data.length) return <EmptyState text="No ranking data" />;

  /* =========================
     FORMAT DATA
  ========================= */
  const formattedData = data.map((d) => ({
    ...d,
    displayName:
      d.role === "INCHARGE"
        ? d.is_me
          ? "Me"
          : `${d.name} (Incharge)`
        : d.is_me
        ? "Me"
        : d.name,
  }));
  
  const myRow = formattedData.find((d) => d.is_me);

  /* =========================
     STRICT TOP 7 ONLY
  ========================= */
  const visibleData = [...formattedData]
    .sort((a, b) => a.rank - b.rank)
    .slice(0, 7);

  /* =========================
     RENDER
  ========================= */
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 sm:p-5">
      <h3 className="font-semibold text-gray-800 mb-4">Distributor Ranking</h3>

      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={visibleData}>
          <GradientDef id="rankingGradient" />

          {/* X AXIS */}
          <XAxis
            dataKey="displayName"
            tick={({ x, y, payload, index }) => {
              const row = visibleData[index];
              return (
                <g transform={`translate(${x},${y})`}>
                  {/* NAME */}
                  <text
                    x={0}
                    y={10}
                    textAnchor="middle"
                    fontSize="12"
                    fill={row.role === "INCHARGE" ? "#7c3aed" : "#374151"}
                    fontWeight={row.role === "INCHARGE" ? 600 : 400}
                  >
                    {payload.value}
                  </text>
                </g>
              );
            }}
          />

          <YAxis allowDecimals={false} />

          <Tooltip
            contentStyle={tooltipStyle}
            cursor={{ fill: "rgba(99,102,241,0.12)" }}
          />

          <Bar dataKey="total_points" isAnimationActive={false}>
            {visibleData.map((entry, index) => (
              <Cell
                key={index}
                fill={entry.is_me ? "url(#rankingGradient)" : "#e0e7ff"}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>

      {/* ✅ ALWAYS SHOW MY RANK */}
      {myRow && (
        <div className="mt-4 text-center text-sm font-semibold text-indigo-600">
          Your Rank: #{myRow.rank}
        </div>
      )}
    </div>
  );
};

/* =========================
   MY MONTHLY DAILY
========================= */

export const MyMonthlyDailyChart = ({ data = [] }) => {
  if (!data.length) return <EmptyState text="No personal data this month" />;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-indigo-100 p-4 sm:p-5">
      <h3 className="font-semibold text-indigo-600 mb-4">
        My Daily Book Points (This Month)
      </h3>

      <ResponsiveContainer width="100%" height={260}>
        <LineChart data={data}>
          <GradientDef id="myDailyGradient" />
          <XAxis dataKey="date" tickFormatter={formatDay} />
          <YAxis allowDecimals={false} />
          <Tooltip labelFormatter={formatDay} contentStyle={tooltipStyle} />
          <Line
            type="monotone"
            dataKey="daily_points"
            stroke="url(#myDailyGradient)"
            strokeWidth={3}
            dot={{ r: 4, fill: "#7c3aed" }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};
