# Prompts

A log of the AI help I used while building this project, what it
suggested, and what I changed in the final code.

### Prompt 1
**Task:** Design the server-side pagination API for the inventory grid

**Prompt:** "I have a Next.js app with 50,000 products. The browser freezes if I render all of them. How should I design an API route that returns only one page of products at a time, with search and filters, and what pagination details should the response include?"

**AI Response Summary:** Suggested a GET route that reads page and limit from the query string, filters the full list on the server, slices out the requested page, and returns the slice together with totalRecords, totalPages, currentPage and hasNextPage so the frontend can render proper pagination controls.

**What I Changed:** I kept the response shape but wrote the filtering with a plain for loop instead of chained array methods, and added the exact filters this client needs (category, min/max price, max stock) plus the sort parameter with the minus prefix for descending order.

### Prompt 2
**Task:** Build a debounce hook for the search box

**Prompt:** "How do I debounce a search input in React so the API is only called 500ms after the user stops typing? I want a reusable hook, not code inside the page component."

**AI Response Summary:** Suggested a useDebounce hook that stores the value in state, sets a setTimeout inside useEffect to update it after the delay, and clears the timeout on cleanup whenever the value changes.

**What I Changed:** I used the hook exactly for the search text, but kept the other filters (category, price, stock) applying immediately, because waiting 500ms on a dropdown or slider felt slow when I tested it.

### Prompt 3
**Task:** Create the analytics dashboard widgets with Recharts

**Prompt:** "I need three dashboard widgets in Next.js with Recharts: KPI cards for total SKUs, total inventory value and out of stock items, a bar chart of the 10 products with the lowest stock, and a pie chart of inventory value by category. The data comes from one /api/analytics route. How should I structure the components?"

**AI Response Summary:** Suggested one small client component per widget, each fetching the analytics route itself, with the totals computed on the server in a single pass over the data (summing price * stockQuantity, counting zero-stock items, grouping value by category, and sorting a copy by stock for the top 10).

**What I Changed:** I kept the one-component-per-widget structure. For the pie chart I added my own colour list and formatted the tooltip values as dollars with commas. For the bar chart I used the SKU on the axis because full product names were too long and overlapped.

### Prompt 4
**Task:** Export the currently filtered products to CSV

**Prompt:** "How can I add an Export to CSV button that downloads the products matching the current search and filters? The API is paginated, so the export needs more than the 50 rows on screen. Plain JavaScript only, no library."

**AI Response Summary:** Suggested fetching the filtered records page by page with a large limit (1000) until hasNextPage is false, joining the values into CSV text with a header row, and downloading it by creating a Blob and a temporary anchor link.

**What I Changed:** I reused the same query builder the table uses, so the export always matches exactly what the user has filtered on screen. I also added a small helper that wraps values in quotes when they contain a comma, and an "Exporting..." state on the button while the pages are being fetched.

### Prompt 5
**Task:** Generate a realistic dataset of 50,000 products

**Prompt:** "I need 50,000 realistic retail products in JavaScript with name, SKU, category, price, cost, stock quantity, reorder level and last updated date. The data must be identical on every request, SKUs must be unique, cost must be below price, and some products should be out of stock. How can I generate this without a database?"

**AI Response Summary:** Suggested a seeded pseudo-random generator (mulberry32) so the output is deterministic, building product names from per-category item lists with adjective prefixes, category-wise price ranges, per-category SKU counters for uniqueness, cost as a percentage of price, and caching the generated array so it is only built once.

**What I Changed:** I chose the eight categories and item lists myself from the client's retail business. I also tuned the stock generation: only a small share of products fall into the low-stock band (0–19 units) so the restock chart shows a realistic spread, and the rest get stock between 20 and 500.
