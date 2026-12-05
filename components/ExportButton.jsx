"use client";

import { useState } from "react";
import { buildQuery } from "./InventoryTable";

var CSV_COLUMNS = [
  "productName",
  "sku",
  "category",
  "price",
  "cost",
  "stockQuantity",
  "reorderLevel",
  "lastUpdated",
];

// wraps a value in quotes if it contains a comma
function csvValue(value) {
  var text = String(value);
  if (text.indexOf(",") !== -1) {
    return '"' + text + '"';
  }
  return text;
}

// Downloads every product that matches the current filters
// as a CSV file. Records are fetched 1000 at a time.
export default function ExportButton(props) {
  var [exporting, setExporting] = useState(false);

  function handleExport() {
    setExporting(true);
    var allProducts = [];
    var page = 1;

    function fetchNextPage() {
      fetch("/api/inventory" + buildQuery(props, page, 1000))
        .then(function (res) {
          return res.json();
        })
        .then(function (result) {
          for (var i = 0; i < result.data.length; i++) {
            allProducts.push(result.data[i]);
          }
          if (result.hasNextPage) {
            page = page + 1;
            fetchNextPage();
          } else {
            downloadCsv(allProducts);
            setExporting(false);
          }
        });
    }

    fetchNextPage();
  }

  function downloadCsv(products) {
    var lines = [];
    lines.push(CSV_COLUMNS.join(","));

    for (var i = 0; i < products.length; i++) {
      var row = [];
      for (var j = 0; j < CSV_COLUMNS.length; j++) {
        row.push(csvValue(products[i][CSV_COLUMNS[j]]));
      }
      lines.push(row.join(","));
    }

    var blob = new Blob([lines.join("\n")], { type: "text/csv" });
    var url = URL.createObjectURL(blob);
    var link = document.createElement("a");
    link.href = url;
    link.download = "inventory-export.csv";
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <button
      className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-indigo-700 disabled:opacity-50"
      onClick={handleExport}
      disabled={exporting}
    >
      <svg
        className="h-4 w-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 4v11m0 0l-4-4m4 4l4-4M4 19h16"
        />
      </svg>
      {exporting ? "Exporting..." : "Export to CSV"}
    </button>
  );
}
