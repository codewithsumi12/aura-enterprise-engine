"use client";

import { useState } from "react";
import SummaryCards from "@/components/SummaryCards";
import StockChart from "@/components/StockChart";
import CategoryChart from "@/components/CategoryChart";
import InventoryTable from "@/components/InventoryTable";
import ExportButton from "@/components/ExportButton";
import useDebounce from "@/hooks/useDebounce";
import { CATEGORIES } from "@/lib/products";

export default function Home() {
  var [searchInput, setSearchInput] = useState("");
  var [category, setCategory] = useState("");
  var [minPrice, setMinPrice] = useState("");
  var [maxPrice, setMaxPrice] = useState("");
  var [anyStock, setAnyStock] = useState(true);
  var [stockLimit, setStockLimit] = useState(20);
  var [page, setPage] = useState(1);
  var [sort, setSort] = useState("");

  // the API is only searched after the user stops typing for 500ms
  var search = useDebounce(searchInput, 500);

  var maxStock = anyStock ? null : stockLimit;

  // true while the table is filtered to out of stock products only
  var outOfStockActive = !anyStock && stockLimit === 0;

  // clicking the Out of Stock card toggles the zero-stock filter
  function handleOutOfStockClick() {
    if (outOfStockActive) {
      setAnyStock(true);
    } else {
      setAnyStock(false);
      setStockLimit(0);
    }
    setPage(1);
    var table = document.getElementById("inventory-table");
    if (table) {
      table.scrollIntoView({ behavior: "smooth" });
    }
  }

  var filters = {
    search: search,
    category: category,
    minPrice: minPrice,
    maxPrice: maxPrice,
    maxStock: maxStock,
    sort: sort,
    page: page,
    setPage: setPage,
    setSort: setSort,
  };

  var inputClass =
    "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200";
  var labelClass =
    "mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500";

  return (
    <div>
      <header className="bg-slate-900">
        <div className="mx-auto flex max-w-7xl items-center gap-4 px-6 py-6">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-600">
            <svg
              className="h-7 w-7 text-white"
              fill="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
            </svg>
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white sm:text-3xl">
              Aura Enterprise Engine
            </h1>
            <p className="mt-1 text-sm text-slate-300">
              Inventory dashboard for Apex Logistics &amp; Retail Solutions —
              50,000 SKUs across all retail stores.
            </p>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-6">
        <SummaryCards
          outOfStockActive={outOfStockActive}
          onOutOfStockClick={handleOutOfStockClick}
        />

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <StockChart />
          <CategoryChart />
        </div>

        <div className="mt-6 rounded-2xl bg-white p-5 shadow">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-5">
            <div>
              <label className={labelClass}>Search</label>
              <div className="relative">
                <svg
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <circle cx="11" cy="11" r="7" />
                  <path
                    strokeLinecap="round"
                    d="M21 21l-4.35-4.35"
                  />
                </svg>
                <input
                  className={inputClass + " pl-9"}
                  type="text"
                  placeholder="Search name or SKU..."
                  value={searchInput}
                  onChange={function (e) {
                    setSearchInput(e.target.value);
                    setPage(1);
                  }}
                />
              </div>
            </div>

            <div>
              <label className={labelClass}>Category</label>
              <select
                className={inputClass}
                value={category}
                onChange={function (e) {
                  setCategory(e.target.value);
                  setPage(1);
                }}
              >
                <option value="">All Categories</option>
                {CATEGORIES.map(function (name) {
                  return (
                    <option key={name} value={name}>
                      {name}
                    </option>
                  );
                })}
              </select>
            </div>

            <div>
              <label className={labelClass}>Min Price ($)</label>
              <input
                className={inputClass}
                type="number"
                min="0"
                placeholder="0"
                value={minPrice}
                onChange={function (e) {
                  setMinPrice(e.target.value);
                  setPage(1);
                }}
              />
            </div>

            <div>
              <label className={labelClass}>Max Price ($)</label>
              <input
                className={inputClass}
                type="number"
                min="0"
                placeholder="Any"
                value={maxPrice}
                onChange={function (e) {
                  setMaxPrice(e.target.value);
                  setPage(1);
                }}
              />
            </div>

            <div>
              <label className={labelClass}>
                Stock Level {anyStock ? "(Any)" : "≤ " + stockLimit}
              </label>
              <input
                className="w-full accent-indigo-600"
                type="range"
                min="0"
                max="500"
                value={stockLimit}
                disabled={anyStock}
                onChange={function (e) {
                  setStockLimit(Number(e.target.value));
                  setPage(1);
                }}
              />
              <label className="mt-1 flex items-center gap-2 text-sm text-slate-600">
                <input
                  className="h-4 w-4 accent-indigo-600"
                  type="checkbox"
                  checked={anyStock}
                  onChange={function (e) {
                    setAnyStock(e.target.checked);
                    setPage(1);
                  }}
                />
                Any stock level
              </label>
            </div>
          </div>

          <div className="mt-4 flex justify-end">
            <ExportButton
              search={search}
              category={category}
              minPrice={minPrice}
              maxPrice={maxPrice}
              maxStock={maxStock}
              sort={sort}
            />
          </div>
        </div>

        <div className="mt-6" id="inventory-table">
          <InventoryTable {...filters} />
        </div>
      </main>
    </div>
  );
}
