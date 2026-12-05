"use client";

import { useEffect, useState } from "react";

// small icons shown on the left of each KPI card
function BoxIcon() {
  return (
    <svg
      className="h-6 w-6"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        strokeLinejoin="round"
        d="M12 2.5l8.5 4.75v9.5L12 21.5l-8.5-4.75v-9.5L12 2.5z"
      />
      <path strokeLinejoin="round" d="M3.5 7.25L12 12l8.5-4.75M12 12v9.5" />
    </svg>
  );
}

function MoneyIcon() {
  return (
    <svg
      className="h-6 w-6"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <rect x="2.5" y="6" width="19" height="12" rx="2" />
      <circle cx="12" cy="12" r="2.6" />
      <path strokeLinecap="round" d="M6 9.5h.01M18 14.5h.01" />
    </svg>
  );
}

function AlertIcon() {
  return (
    <svg
      className="h-6 w-6"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path strokeLinejoin="round" d="M12 4L2.75 20h18.5L12 4z" />
      <path strokeLinecap="round" d="M12 10v4M12 17h.01" />
    </svg>
  );
}

// The three KPI cards at the top of the dashboard.
// The Out of Stock card is clickable: it toggles the table filter
// so only products with zero stock are shown.
export default function SummaryCards(props) {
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
    return <p className="text-slate-500">Loading summary...</p>;
  }

  var cards = [
    {
      label: "Total SKUs",
      value: stats.totalSkus.toLocaleString("en-US"),
      icon: <BoxIcon />,
      chipClass: "bg-indigo-100 text-indigo-600",
    },
    {
      label: "Total Inventory Value ($)",
      value: "$" + stats.totalInventoryValue.toLocaleString("en-US"),
      icon: <MoneyIcon />,
      chipClass: "bg-emerald-100 text-emerald-600",
    },
    {
      label: "Out of Stock Items",
      value: stats.outOfStockItems.toLocaleString("en-US"),
      icon: <AlertIcon />,
      chipClass: "bg-rose-100 text-rose-600",
      clickable: true,
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
      {cards.map(function (card) {
        var cardClass =
          "flex items-center gap-4 rounded-2xl bg-white p-5 shadow";
        var onClick = null;
        if (card.clickable) {
          cardClass +=
            " cursor-pointer transition hover:shadow-md hover:ring-2 hover:ring-indigo-300";
          if (props.outOfStockActive) {
            cardClass += " ring-2 ring-indigo-500";
          }
          onClick = props.onOutOfStockClick;
        }
        return (
          <div key={card.label} className={cardClass} onClick={onClick}>
            <div
              className={
                "flex h-12 w-12 shrink-0 items-center justify-center rounded-xl " +
                card.chipClass
              }
            >
              {card.icon}
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                {card.label}
              </p>
              <p className="mt-1 text-3xl font-bold text-slate-900">
                {card.value}
              </p>
              {card.clickable ? (
                <p className="mt-1 text-xs font-medium text-indigo-600">
                  Click to view
                </p>
              ) : null}
            </div>
          </div>
        );
      })}
    </div>
  );
}
