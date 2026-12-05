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
    "rounded border border-gray-300 px-3 py-2 text-sm w-full";
  var labelClass = "block text-sm font-medium text-gray-700 mb-1";

  return (
    <main className="mx-auto max-w-7xl p-6">
      <header className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">
          Aura Enterprise Engine
        </h1>
        <p className="mt-1 text-gray-600">
          Inventory dashboard for Apex Logistics &amp; Retail Solutions —
          50,000 SKUs across all retail stores.
        </p>
      </header>

      <SummaryCards />

      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <StockChart />
        <CategoryChart />
      </div>

      <div className="mt-6 rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-5">
          <div>
            <label className={labelClass}>Search</label>
            <input
              className={inputClass}
              type="text"
              placeholder="Search name or SKU..."
              value={searchInput}
              onChange={function (e) {
                setSearchInput(e.target.value);
                setPage(1);
              }}
            />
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
              className="w-full"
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
            <label className="mt-1 flex items-center gap-2 text-sm text-gray-600">
              <input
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

      <div className="mt-6">
        <InventoryTable {...filters} />
      </div>
    </main>
  );
}
