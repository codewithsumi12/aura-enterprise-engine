"use client";

import { useEffect, useState } from "react";

// Builds the query string shared by the table request.
export function buildQuery(props, page, limit) {
  var query = "?page=" + page + "&limit=" + limit;
  if (props.search) {
    query = query + "&search=" + encodeURIComponent(props.search);
  }
  if (props.category) {
    query = query + "&category=" + encodeURIComponent(props.category);
  }
  if (props.minPrice !== "") {
    query = query + "&minPrice=" + props.minPrice;
  }
  if (props.maxPrice !== "") {
    query = query + "&maxPrice=" + props.maxPrice;
  }
  if (props.maxStock !== null) {
    query = query + "&maxStock=" + props.maxStock;
  }
  if (props.sort) {
    query = query + "&sort=" + props.sort;
  }
  return query;
}

// The inventory data grid. Only one page of products is
// fetched and rendered at a time, so the browser never has
// to handle the full 50,000 rows.
export default function InventoryTable(props) {
  var [products, setProducts] = useState([]);
  var [totalRecords, setTotalRecords] = useState(0);
  var [totalPages, setTotalPages] = useState(0);
  var [loading, setLoading] = useState(true);

  useEffect(
    function () {
      setLoading(true);
      fetch("/api/inventory" + buildQuery(props, props.page, 50))
        .then(function (res) {
          return res.json();
        })
        .then(function (result) {
          setProducts(result.data);
          setTotalRecords(result.totalRecords);
          setTotalPages(result.totalPages);
          setLoading(false);
        });
    },
    [
      props.page,
      props.search,
      props.category,
      props.minPrice,
      props.maxPrice,
      props.maxStock,
      props.sort,
    ]
  );

  // clicking a column header sorts by it, clicking again reverses it
  function handleSort(field) {
    if (props.sort === field) {
      props.setSort("-" + field);
    } else if (props.sort === "-" + field) {
      props.setSort(field);
    } else {
      props.setSort(field);
    }
    props.setPage(1);
  }

  function sortArrow(field) {
    if (props.sort === field) {
      return " ↑";
    }
    if (props.sort === "-" + field) {
      return " ↓";
    }
    return "";
  }

  var headerClass =
    "sticky top-0 bg-slate-900 px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-white";
  var sortableHeaderClass = headerClass + " cursor-pointer select-none";

  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow">
      <div className="max-h-[600px] overflow-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr>
              <th
                className={sortableHeaderClass}
                onClick={function () {
                  handleSort("productName");
                }}
              >
                Product Name{sortArrow("productName")}
              </th>
              <th className={headerClass}>SKU</th>
              <th className={headerClass}>Category</th>
              <th
                className={sortableHeaderClass}
                onClick={function () {
                  handleSort("price");
                }}
              >
                Price ($){sortArrow("price")}
              </th>
              <th className={headerClass}>Cost ($)</th>
              <th
                className={sortableHeaderClass}
                onClick={function () {
                  handleSort("stockQuantity");
                }}
              >
                Stock{sortArrow("stockQuantity")}
              </th>
              <th className={headerClass}>Reorder Level</th>
              <th className={headerClass}>Last Updated</th>
            </tr>
          </thead>
          <tbody>
            {products.map(function (product, index) {
              return (
                <tr
                  key={product.sku}
                  className={
                    "border-t border-slate-100 transition hover:bg-indigo-50 " +
                    (index % 2 === 1 ? "bg-slate-50" : "bg-white")
                  }
                >
                  <td className="px-4 py-2.5 text-sm font-medium text-slate-900">
                    {product.productName}
                  </td>
                  <td className="px-4 py-2.5 text-sm text-slate-500">
                    {product.sku}
                  </td>
                  <td className="px-4 py-2.5 text-sm text-slate-700">
                    {product.category}
                  </td>
                  <td className="px-4 py-2.5 text-sm text-slate-700">
                    {product.price.toFixed(2)}
                  </td>
                  <td className="px-4 py-2.5 text-sm text-slate-700">
                    {product.cost.toFixed(2)}
                  </td>
                  <td className="px-4 py-2.5 text-sm text-slate-700">
                    {product.stockQuantity}
                  </td>
                  <td className="px-4 py-2.5 text-sm text-slate-700">
                    {product.reorderLevel}
                  </td>
                  <td className="px-4 py-2.5 text-sm text-slate-500">
                    {product.lastUpdated.substring(0, 10)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {loading && (
          <p className="p-4 text-sm text-slate-500">Loading products...</p>
        )}
        {!loading && products.length === 0 && (
          <p className="p-4 text-sm text-slate-500">
            No products match these filters.
          </p>
        )}
      </div>

      <div className="flex items-center justify-between border-t border-slate-200 px-5 py-3">
        <p className="text-sm text-slate-600">
          {totalRecords.toLocaleString("en-US")} products found
        </p>
        <div className="flex items-center gap-3">
          <button
            className="rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 text-sm font-medium text-slate-700 transition hover:border-indigo-400 hover:text-indigo-600 disabled:opacity-40"
            disabled={props.page <= 1}
            onClick={function () {
              props.setPage(props.page - 1);
            }}
          >
            Previous
          </button>
          <span className="text-sm font-medium text-slate-700">
            Page {props.page} of {totalPages.toLocaleString("en-US")}
          </span>
          <button
            className="rounded-lg bg-indigo-600 px-3.5 py-1.5 text-sm font-medium text-white transition hover:bg-indigo-700 disabled:opacity-40"
            disabled={props.page >= totalPages}
            onClick={function () {
              props.setPage(props.page + 1);
            }}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
