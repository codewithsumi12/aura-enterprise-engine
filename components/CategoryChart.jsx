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
  "#2563eb",
  "#16a34a",
  "#f59e0b",
  "#dc2626",
  "#7c3aed",
  "#0891b2",
  "#db2777",
  "#65a30d",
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
    <div className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
      <h2 className="mb-1 text-lg font-semibold">
        Inventory Value by Category
      </h2>
      <p className="mb-4 text-sm text-gray-500">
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
