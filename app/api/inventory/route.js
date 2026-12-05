import { NextResponse } from "next/server";
import { getProducts } from "@/lib/products";

// GET /api/inventory
// Supports server side pagination plus search and filters, e.g.
// /api/inventory?page=1&limit=50&search=audio&category=Electronics&sort=-price
export function GET(request) {
  var params = request.nextUrl.searchParams;

  var page = parseInt(params.get("page")) || 1;
  var limit = parseInt(params.get("limit")) || 50;
  var search = (params.get("search") || "").toLowerCase();
  var category = params.get("category") || "";
  var minPrice = params.get("minPrice");
  var maxPrice = params.get("maxPrice");
  var maxStock = params.get("maxStock");
  var sort = params.get("sort") || "";

  var products = getProducts();
  var filtered = [];

  for (var i = 0; i < products.length; i++) {
    var product = products[i];

    if (search) {
      var nameMatch =
        product.productName.toLowerCase().indexOf(search) !== -1;
      var skuMatch = product.sku.toLowerCase().indexOf(search) !== -1;
      if (!nameMatch && !skuMatch) {
        continue;
      }
    }
    if (category && product.category !== category) {
      continue;
    }
    if (minPrice !== null && minPrice !== "" && product.price < Number(minPrice)) {
      continue;
    }
    if (maxPrice !== null && maxPrice !== "" && product.price > Number(maxPrice)) {
      continue;
    }
    if (maxStock !== null && maxStock !== "" && product.stockQuantity > Number(maxStock)) {
      continue;
    }

    filtered.push(product);
  }

  // sorting, e.g. "price" low to high and "-price" high to low
  if (sort) {
    var descending = sort.charAt(0) === "-";
    var field = descending ? sort.substring(1) : sort;
    filtered.sort(function (a, b) {
      var result = 0;
      if (field === "productName") {
        result = a.productName.localeCompare(b.productName);
      } else {
        result = a[field] - b[field];
      }
      return descending ? -result : result;
    });
  }

  var totalRecords = filtered.length;
  var totalPages = Math.ceil(totalRecords / limit);
  var start = (page - 1) * limit;
  var data = filtered.slice(start, start + limit);

  return NextResponse.json({
    data: data,
    totalRecords: totalRecords,
    totalPages: totalPages,
    currentPage: page,
    hasNextPage: page < totalPages,
  });
}
