"use client";

import { useEffect, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

// Bar chart of the 10 products with the lowest stock,
// so the team knows what to restock first.
export default function StockChart() {
  var [lowStock, setLowStock] = useState([]);

  useEffect(function () {
    fetch("/api/analytics")
      .then(function (res) {
        return res.json();
      })
      .then(function (data) {
        setLowStock(data.lowStock);
      });
  }, []);

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
      <h2 className="mb-1 text-lg font-semibold">
        Restock Priority — Lowest Stock
      </h2>
      <p className="mb-4 text-sm text-gray-500">
        Top 10 products closest to running out
      </p>
      <div style={{ width: "100%", height: 300 }}>
        <ResponsiveContainer>
          <BarChart data={lowStock}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="sku" tick={{ fontSize: 11 }} />
            <YAxis allowDecimals={false} />
            <Tooltip />
            <Bar dataKey="stockQuantity" name="Stock" fill="#2563eb" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
