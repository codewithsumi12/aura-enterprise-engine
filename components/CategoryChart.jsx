"use client";

import { useEffect, useState } from "react";
import {
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

var COLORS = [
  "#6366f1",
  "#10b981",
  "#f59e0b",
  "#f43f5e",
  "#0ea5e9",
  "#8b5cf6",
  "#14b8a6",
  "#f97316",
];

// Pie chart of how the total inventory value is split
// between the product categories.
export default function CategoryChart() {
  var [data, setData] = useState([]);

  useEffect(function () {
    fetch("/api/analytics")
      .then(function (res) {
        return res.json();
      })
      .then(function (result) {
        setData(result.valuationByCategory);
      });
  }, []);

  return (
    <div className="rounded-2xl bg-white p-6 shadow">
      <h2 className="mb-1 text-lg font-semibold text-slate-900">
        Inventory Value by Category
      </h2>
      <p className="mb-4 text-sm text-slate-500">
        Share of total stock value per category
      </p>
      <div style={{ width: "100%", height: 300 }}>
        <ResponsiveContainer>
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="category"
              outerRadius={100}
              label
            >
              {data.map(function (entry, index) {
                return (
                  <Cell
                    key={entry.category}
                    fill={COLORS[index % COLORS.length]}
                  />
                );
              })}
            </Pie>
            <Tooltip
              formatter={function (value) {
                return "$" + value.toLocaleString("en-US");
              }}
            />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
