// Product catalogue for the Aura Enterprise Engine.
//
// The client database has 50,000 SKUs, so the catalogue is generated
// here with a seeded random function. Because the seed never changes,
// every API request works on the exact same list of products.
// The list is built once and then kept in memory.

function mulberry32(seed) {
  return function () {
    seed = seed + 0x6d2b79f5;
    var t = seed;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t = t ^ (t + Math.imul(t ^ (t >>> 7), t | 61));
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

var ADJECTIVES = [
  "Classic",
  "Premium",
  "Ultra",
  "Essential",
  "Deluxe",
  "Prime",
  "Elite",
  "Smart",
  "Eco",
  "Pro",
];

// items and rough price range for every category
var CATEGORY_ITEMS = {
  Electronics: {
    prefix: "ELE",
    minPrice: 20,
    maxPrice: 1200,
    items: [
      "Wireless Headphones",
      "Bluetooth Speaker",
      "LED Monitor",
      "Mechanical Keyboard",
      "Wireless Mouse",
      "USB-C Charger",
      "Smart Watch",
      "Tablet Stand",
      "Webcam",
      "Power Bank",
      "Noise Cancelling Earbuds",
      "Portable Hard Drive",
    ],
  },
  Apparel: {
    prefix: "APP",
    minPrice: 10,
    maxPrice: 250,
    items: [
      "Cotton T-Shirt",
      "Denim Jacket",
      "Running Shoes",
      "Wool Sweater",
      "Baseball Cap",
      "Hooded Sweatshirt",
      "Formal Shirt",
      "Yoga Leggings",
      "Winter Gloves",
      "Canvas Sneakers",
    ],
  },
  "Home Goods": {
    prefix: "HOM",
    minPrice: 15,
    maxPrice: 600,
    items: [
      "Ceramic Dinner Set",
      "Stainless Steel Cookware",
      "Memory Foam Pillow",
      "Cotton Bed Sheet Set",
      "Table Lamp",
      "Storage Basket",
      "Non-Stick Frying Pan",
      "Scented Candle Set",
      "Bath Towel Set",
      "Wooden Cutting Board",
    ],
  },
  Sports: {
    prefix: "SPO",
    minPrice: 15,
    maxPrice: 500,
    items: [
      "Yoga Mat",
      "Dumbbell Set",
      "Resistance Bands",
      "Camping Tent",
      "Insulated Water Bottle",
      "Cycling Helmet",
      "Badminton Racket",
      "Football",
      "Gym Duffel Bag",
      "Jump Rope",
    ],
  },
  Beauty: {
    prefix: "BEA",
    minPrice: 8,
    maxPrice: 150,
    items: [
      "Herbal Face Wash",
      "Moisturising Cream",
      "Hair Serum",
      "Lip Balm Pack",
      "Sunscreen Lotion",
      "Clay Face Mask",
      "Body Lotion",
      "Nail Polish Set",
    ],
  },
  Grocery: {
    prefix: "GRO",
    minPrice: 3,
    maxPrice: 80,
    items: [
      "Organic Basmati Rice",
      "Whole Wheat Flour",
      "Cold Pressed Olive Oil",
      "Raw Honey Jar",
      "Green Tea Pack",
      "Mixed Dry Fruits",
      "Turmeric Powder",
      "Sea Salt Pack",
    ],
  },
  Toys: {
    prefix: "TOY",
    minPrice: 10,
    maxPrice: 200,
    items: [
      "Building Block Set",
      "Remote Control Car",
      "Plush Teddy Bear",
      "Board Game",
      "Puzzle 1000 Pieces",
      "Action Figure",
      "Water Colour Set",
      "Toy Train Set",
    ],
  },
  Automotive: {
    prefix: "AUT",
    minPrice: 15,
    maxPrice: 700,
    items: [
      "Car Vacuum Cleaner",
      "Tyre Inflator",
      "Leather Seat Cover",
      "Dashboard Phone Mount",
      "Microfiber Cleaning Kit",
      "Jump Starter Cable",
      "Car Air Freshener",
      "All Weather Floor Mats",
    ],
  },
};

export var CATEGORIES = Object.keys(CATEGORY_ITEMS);

var TOTAL_PRODUCTS = 50000;

function roundMoney(value) {
  return Math.round(value * 100) / 100;
}

function buildProducts() {
  var random = mulberry32(987654321);
  var products = [];
  var counters = {};

  for (var i = 0; i < TOTAL_PRODUCTS; i++) {
    var category = CATEGORIES[Math.floor(random() * CATEGORIES.length)];
    var info = CATEGORY_ITEMS[category];

    var item = info.items[Math.floor(random() * info.items.length)];
    var adjective = ADJECTIVES[Math.floor(random() * ADJECTIVES.length)];
    var productName = adjective + " " + item;
    // some products are listed without the adjective
    if (random() < 0.25) {
      productName = item;
    }

    if (!counters[category]) {
      counters[category] = 0;
    }
    counters[category] = counters[category] + 1;
    var sku = info.prefix + "-" + String(counters[category]).padStart(6, "0");

    var price = roundMoney(
      info.minPrice + random() * (info.maxPrice - info.minPrice)
    );
    // cost is always lower than the selling price
    var cost = roundMoney(price * (0.5 + random() * 0.3));
    if (cost >= price) {
      cost = roundMoney(price * 0.7);
    }

    // most products have normal stock, a small share is running low
    // and a few are completely out of stock
    var stockQuantity;
    var roll = random();
    if (roll < 0.002) {
      stockQuantity = Math.floor(random() * 20);
    } else {
      stockQuantity = 20 + Math.floor(Math.pow(random(), 1.5) * 480);
    }

    var reorderLevel = 5 + Math.floor(random() * 25);

    var daysAgo = Math.floor(random() * 90);
    var lastUpdated = new Date(Date.now() - daysAgo * 24 * 60 * 60 * 1000);

    products.push({
      productName: productName,
      sku: sku,
      category: category,
      price: price,
      cost: cost,
      stockQuantity: stockQuantity,
      reorderLevel: reorderLevel,
      lastUpdated: lastUpdated.toISOString(),
    });
  }

  return products;
}

// the catalogue is generated only on first use
var cachedProducts = null;

export function getProducts() {
  if (cachedProducts === null) {
    cachedProducts = buildProducts();
  }
  return cachedProducts;
}
