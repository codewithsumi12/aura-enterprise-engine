# Aura Enterprise Engine

Enterprise inventory dashboard built for **Apex Logistics & Retail Solutions**.
Their old system used to freeze when managers opened the inventory list,
because it tried to load everything at once. This dashboard works on a
catalogue of **50,000 SKUs** and stays fast by only ever fetching one page
of products at a time.

## Features

- **Server-side pagination** — the data grid loads 50 products per page
  from the API, never the full catalogue.
- **Debounced search** — search by product name or SKU; the API is called
  500ms after the user stops typing, not on every keystroke.
- **Filters** — category dropdown, stock level slider, min/max price range.
- **Sortable columns** — click a column header to sort by name, price or stock.
- **Analytics widgets** — KPI cards (total SKUs, total inventory value,
  out of stock items), a bar chart of the 10 products closest to running
  out (restock priority) and a pie chart of inventory value by category.
- **Export to CSV** — downloads the currently filtered products as a
  `.csv` file for offline use.

## Tech Stack

- Next.js (App Router) with JavaScript
- Tailwind CSS for styling
- Recharts for the dashboard charts

## Running the project

```bash
npm install
npm run dev
```

Open http://localhost:3000 in the browser.

For a production build:

```bash
npm run build
npm run start
```

## API routes

### `GET /api/inventory`

Returns one page of products with pagination details.

Query parameters:

| Parameter  | Description                                   |
| ---------- | --------------------------------------------- |
| `page`     | Page number (default `1`)                     |
| `limit`    | Products per page (default `50`)              |
| `search`   | Matches product name or SKU (case-insensitive)|
| `category` | Exact category name                           |
| `minPrice` | Only products priced at or above this value   |
| `maxPrice` | Only products priced at or below this value   |
| `maxStock` | Only products with stock at or below this     |
| `sort`     | `price`, `-price`, `productName`, `-productName`, `stockQuantity`, `-stockQuantity` |

Response:

```json
{
  "data": [],
  "totalRecords": 50000,
  "totalPages": 1000,
  "currentPage": 1,
  "hasNextPage": true
}
```

### `GET /api/analytics`

Returns the numbers used by the dashboard widgets: `totalSkus`,
`totalInventoryValue`, `outOfStockItems`, `valuationByCategory`
(value and product count per category) and `lowStock` (the 10 products
with the lowest stock).

## Project structure

```
app/          Pages and API routes
components/   SummaryCards, StockChart, CategoryChart,
              InventoryTable, ExportButton
hooks/        useDebounce
lib/          Product catalogue generator (50,000 products)
```

The product catalogue is generated in `lib/products.js` with a seeded
random function, so every request sees the same 50,000 products, and the
list is cached in memory after the first request.
