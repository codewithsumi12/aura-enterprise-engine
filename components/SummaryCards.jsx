"use client";

import { useEffect, useState } from "react";

// The three KPI cards at the top of the dashboard.
export default function SummaryCards() {
  var [stats, setStats] = useState(null);

  useEffect(function () {
    fetch("/api/analytics")
      .then(function (res) {
        return res.json();
      })
      .then(function (data) {
        setStats(data);
      });
  }, []);

  if (stats === null) {
    return <p className="text-gray-500">Loading summary...</p>;
  }

  var cards = [
    { label: "Total SKUs", value: stats.totalSkus.toLocaleString("en-US") },
    {
      label: "Total Inventory Value ($)",
      value: "$" + stats.totalInventoryValue.toLocaleString("en-US"),
    },
    {
      label: "Out of Stock Items",
      value: stats.outOfStockItems.toLocaleString("en-US"),
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {cards.map(function (card) {
        return (
          <div
            key={card.label}
            className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm"
          >
            <p className="text-sm text-gray-500">{card.label}</p>
            <p className="mt-1 text-3xl font-bold text-gray-900">
              {card.value}
            </p>
          </div>
        );
      })}
    </div>
  );
}
