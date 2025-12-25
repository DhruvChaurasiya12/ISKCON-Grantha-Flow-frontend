import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

/* =========================
   THEME COLORS (INDIGO → PURPLE)
========================= */
const COLORS = {
  MB: "#6d28d9", // purple-700
  B: "#7c3aed",  // purple-600
  M: "#4f46e5",  // indigo-600
  S: "#6366f1",  // indigo-500
};

const LABELS = {
  MB: "Maha Books",
  B: "Big Books",
  M: "Medium Books",
  S: "Small Books",
};

export default function CategoryDistributionChart({ data = [] }) {
  if (!data.length)
    return (
      <div className="h-[260px] flex items-center justify-center text-gray-400 text-sm">
        No category data available
      </div>
    );

  const chartData = data.map((d) => ({
    name: LABELS[d.category],
    value: d.total_books,
    color: COLORS[d.category],
  }));

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
      <h3 className="font-semibold text-gray-800 mb-4">
        Category-wise Distribution
      </h3>

      <ResponsiveContainer width="100%" height={260}>
        <PieChart>
          <Tooltip
            formatter={(value, name) => [`${value} books`, name]}
            contentStyle={{
              borderRadius: "12px",
              border: "1px solid #e5e7eb",
              boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
            }}
          />

          <Pie
            data={chartData}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={90}
            innerRadius={45}
            paddingAngle={3}
            isAnimationActive
          >
            {chartData.map((entry, index) => (
              <Cell key={index} fill={entry.color} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
