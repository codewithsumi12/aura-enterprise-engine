import { NextResponse } from "next/server";
import { getProducts } from "@/lib/products";

// GET /api/analytics
// One pass over the catalogue to calculate the numbers the
// dashboard widgets need, so the page makes a single request.
export function GET() {
  var products = getProducts();

  var totalInventoryValue = 0;
  var outOfStockItems = 0;
  var categoryMap = {};

  for (var i = 0; i < products.length; i++) {
    var product = products[i];
    var value = product.price * product.stockQuantity;

    totalInventoryValue = totalInventoryValue + value;
    if (product.stockQuantity === 0) {
      outOfStockItems = outOfStockItems + 1;
    }

    if (!categoryMap[product.category]) {
      categoryMap[product.category] = {
        category: product.category,
        value: 0,
        count: 0,
      };
    }
    categoryMap[product.category].value =
      categoryMap[product.category].value + value;
    categoryMap[product.category].count =
      categoryMap[product.category].count + 1;
  }

  var valuationByCategory = [];
  var categories = Object.keys(categoryMap);
  for (var j = 0; j < categories.length; j++) {
    var entry = categoryMap[categories[j]];
    valuationByCategory.push({
      category: entry.category,
      value: Math.round(entry.value),
      count: entry.count,
    });
  }

  // the 10 products closest to running out, for the restock chart
  var sortedByStock = products.slice();
  sortedByStock.sort(function (a, b) {
    if (a.stockQuantity === b.stockQuantity) {
      return a.productName.localeCompare(b.productName);
    }
    return a.stockQuantity - b.stockQuantity;
  });

  var lowStock = [];
  for (var k = 0; k < 10 && k < sortedByStock.length; k++) {
    lowStock.push({
      productName: sortedByStock[k].productName,
      sku: sortedByStock[k].sku,
      stockQuantity: sortedByStock[k].stockQuantity,
    });
  }

  return NextResponse.json({
    totalSkus: products.length,
    totalInventoryValue: Math.round(totalInventoryValue),
    outOfStockItems: outOfStockItems,
    valuationByCategory: valuationByCategory,
    lowStock: lowStock,
  });
}
