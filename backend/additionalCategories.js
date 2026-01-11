// Additional category products to be merged with sampleData.js
const additionalProducts = [
  // Food Category (8+ items)
  {
    name: "Organic Honey",
    description: "Pure organic wildflower honey, locally sourced and unprocessed. Perfect for tea and cooking.",
    price: 24.99,
    image: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=400&h=400&fit=crop",
    category: "Food",
    brand: "Nature's Best",
    countInStock: 40,
    featured: true
  },
  {
    name: "Premium Coffee Beans",
    description: "Single-origin arabica coffee beans, medium roast with chocolate and caramel notes.",
    price: 18.99,
    image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400&h=400&fit=crop",
    category: "Food",
    brand: "Blue Mountain",
    countInStock: 35
  },
  {
    name: "Artisan Pasta Set",
    description: "Handmade Italian pasta variety pack with traditional shapes and premium durum wheat.",
    price: 32.99,
    image: "https://images.unsplash.com/photo-1551892374-ecf8754cf8b0?w=400&h=400&fit=crop",
    category: "Food",
    brand: "Barilla Artisan",
    countInStock: 25
  },
  {
    name: "Gourmet Chocolate Box",
    description: "Assorted premium chocolates with various fillings, perfect for gifts or personal indulgence.",
    price: 45.99,
    image: "https://images.unsplash.com/photo-1549007994-cb92caebd54b?w=400&h=400&fit=crop",
    category: "Food",
    brand: "Godiva",
    countInStock: 20
  },
  {
    name: "Organic Olive Oil",
    description: "Extra virgin olive oil from Mediterranean olives, cold-pressed for maximum flavor.",
    price: 28.99,
    image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=400&h=400&fit=crop",
    category: "Food",
    brand: "Mediterranean Gold",
    countInStock: 30
  },
  {
    name: "Spice Collection Set",
    description: "Premium spice collection with 12 essential spices in airtight containers.",
    price: 39.99,
    image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400&h=400&fit=crop",
    category: "Food",
    brand: "Spice World",
    countInStock: 22
  },
  {
    name: "Green Tea Selection",
    description: "Variety pack of premium green teas from different regions, rich in antioxidants.",
    price: 26.99,
    image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400&h=400&fit=crop",
    category: "Food",
    brand: "Zen Tea",
    countInStock: 28
  },
  {
    name: "Protein Energy Bars",
    description: "Pack of 12 protein bars with natural ingredients, perfect for post-workout nutrition.",
    price: 34.99,
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=400&fit=crop",
    category: "Food",
    brand: "FitBar",
    countInStock: 45
  },

  // Toys Category (8+ items)
  {
    name: "Educational Building Blocks",
    description: "STEM learning building blocks set with 200+ pieces for creative construction and learning.",
    price: 49.99,
    image: "https://images.unsplash.com/photo-1558877385-1f5c2e4b8b8a?w=400&h=400&fit=crop",
    category: "Toys",
    brand: "LEGO Education",
    countInStock: 30,
    featured: true
  },
  {
    name: "Remote Control Drone",
    description: "Beginner-friendly drone with HD camera, altitude hold, and easy controls for kids.",
    price: 89.99,
    image: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=400&h=400&fit=crop",
    category: "Toys",
    brand: "SkyTech",
    countInStock: 18
  },
  {
    name: "Interactive Robot Toy",
    description: "Programmable robot toy that teaches coding basics through fun games and activities.",
    price: 129.99,
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=400&h=400&fit=crop",
    category: "Toys",
    brand: "Wonder Workshop",
    countInStock: 15
  },
  {
    name: "Art & Craft Supplies Kit",
    description: "Complete art set with crayons, markers, colored pencils, and drawing paper for creative kids.",
    price: 35.99,
    image: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400&h=400&fit=crop",
    category: "Toys",
    brand: "Crayola",
    countInStock: 25
  },
  {
    name: "Puzzle Game Collection",
    description: "Set of 4 jigsaw puzzles with different difficulty levels, great for family time.",
    price: 24.99,
    image: "https://images.unsplash.com/photo-1606092195730-5d7b9af1efc5?w=400&h=400&fit=crop",
    category: "Toys",
    brand: "Ravensburger",
    countInStock: 35
  },
  {
    name: "Musical Keyboard Toy",
    description: "37-key electronic keyboard with multiple sounds, rhythms, and learning modes.",
    price: 79.99,
    image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop",
    category: "Toys",
    brand: "Yamaha Kids",
    countInStock: 20
  },
  {
    name: "Action Figure Set",
    description: "Superhero action figures with accessories and vehicles for imaginative play.",
    price: 42.99,
    image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400&h=400&fit=crop",
    category: "Toys",
    brand: "Marvel",
    countInStock: 28
  },
  {
    name: "Board Game Collection",
    description: "Classic board games bundle including Monopoly, Scrabble, and Chess for family fun.",
    price: 59.99,
    image: "https://images.unsplash.com/photo-1606092195730-5d7b9af1efc5?w=400&h=400&fit=crop",
    category: "Toys",
    brand: "Hasbro",
    countInStock: 22
  },

  // Shoes Category (8+ items)
  {
    name: "Running Sneakers",
    description: "Lightweight running shoes with advanced cushioning and breathable mesh upper.",
    price: 129.99,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop",
    category: "Shoes",
    brand: "Nike",
    countInStock: 40,
    featured: true
  },
  {
    name: "Leather Dress Shoes",
    description: "Classic oxford dress shoes made from genuine leather, perfect for formal occasions.",
    price: 189.99,
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=400&fit=crop",
    category: "Shoes",
    brand: "Cole Haan",
    countInStock: 25
  },
  {
    name: "Casual Canvas Sneakers",
    description: "Comfortable canvas sneakers with rubber sole, perfect for everyday casual wear.",
    price: 65.99,
    image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=400&h=400&fit=crop",
    category: "Shoes",
    brand: "Converse",
    countInStock: 35
  },
  {
    name: "High Heel Pumps",
    description: "Elegant pointed-toe pumps with 3-inch heel, available in multiple colors.",
    price: 95.99,
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400&h=400&fit=crop",
    category: "Shoes",
    brand: "Nine West",
    countInStock: 20
  },
  {
    name: "Hiking Boots",
    description: "Waterproof hiking boots with ankle support and durable tread for outdoor adventures.",
    price: 159.99,
    image: "https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=400&h=400&fit=crop",
    category: "Shoes",
    brand: "Merrell",
    countInStock: 18
  },
  {
    name: "Ballet Flats",
    description: "Comfortable ballet flats with soft leather upper and flexible sole for all-day wear.",
    price: 79.99,
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400&h=400&fit=crop",
    category: "Shoes",
    brand: "Tory Burch",
    countInStock: 30
  },
  {
    name: "Winter Boots",
    description: "Insulated winter boots with waterproof exterior and warm fleece lining.",
    price: 139.99,
    image: "https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=400&h=400&fit=crop",
    category: "Shoes",
    brand: "UGG",
    countInStock: 22
  },
  {
    name: "Sports Sandals",
    description: "Adjustable sports sandals with cushioned footbed and secure straps for active wear.",
    price: 69.99,
    image: "https://images.unsplash.com/photo-1506629905607-d405b7a30db5?w=400&h=400&fit=crop",
    category: "Shoes",
    brand: "Teva",
    countInStock: 28
  },

  // Sports Category (8+ items)
  {
    name: "Professional Basketball",
    description: "Official size basketball with premium leather composite and superior grip.",
    price: 49.99,
    image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=400&h=400&fit=crop",
    category: "Sports",
    brand: "Spalding",
    countInStock: 30,
    featured: true
  },
  {
    name: "Yoga Mat Premium",
    description: "Non-slip yoga mat with extra thickness for comfort and superior grip during practice.",
    price: 39.99,
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=400&fit=crop",
    category: "Sports",
    brand: "Manduka",
    countInStock: 45
  },
  {
    name: "Adjustable Dumbbells",
    description: "Space-saving adjustable dumbbells with quick weight change system, 5-50 lbs each.",
    price: 299.99,
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=400&fit=crop",
    category: "Sports",
    brand: "Bowflex",
    countInStock: 15
  },
  {
    name: "Tennis Racket Set",
    description: "Professional tennis racket with strings and grip tape, perfect for intermediate players.",
    price: 129.99,
    image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=400&fit=crop",
    category: "Sports",
    brand: "Wilson",
    countInStock: 20
  },
  {
    name: "Swimming Goggles",
    description: "Anti-fog swimming goggles with UV protection and adjustable straps.",
    price: 24.99,
    image: "https://images.unsplash.com/photo-1530549387789-4c1017266635?w=400&h=400&fit=crop",
    category: "Sports",
    brand: "Speedo",
    countInStock: 40
  },
  {
    name: "Resistance Bands Set",
    description: "Complete resistance band set with multiple resistance levels and door anchor.",
    price: 34.99,
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=400&fit=crop",
    category: "Sports",
    brand: "TRX",
    countInStock: 35
  },
  {
    name: "Golf Club Set",
    description: "Complete golf club set for beginners with driver, irons, putter, and golf bag.",
    price: 399.99,
    image: "https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=400&h=400&fit=crop",
    category: "Sports",
    brand: "Callaway",
    countInStock: 12
  },
  {
    name: "Fitness Tracker Watch",
    description: "Smart fitness tracker with heart rate monitor, GPS, and waterproof design.",
    price: 199.99,
    image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=400&fit=crop",
    category: "Sports",
    brand: "Fitbit",
    countInStock: 25
  },

  // Furniture Category (8+ items)
  {
    name: "Modern Office Chair",
    description: "Ergonomic office chair with lumbar support, adjustable height, and breathable mesh back.",
    price: 299.99,
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop",
    category: "Furniture",
    brand: "Herman Miller",
    countInStock: 20,
    featured: true
  },
  {
    name: "Wooden Dining Table",
    description: "Solid wood dining table for 6 people with natural finish and sturdy construction.",
    price: 799.99,
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop",
    category: "Furniture",
    brand: "West Elm",
    countInStock: 8
  },
  {
    name: "Comfortable Sofa Set",
    description: "3-piece sectional sofa with soft cushions and durable fabric upholstery.",
    price: 1299.99,
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop",
    category: "Furniture",
    brand: "IKEA",
    countInStock: 6
  },
  {
    name: "Bookshelf Unit",
    description: "5-tier wooden bookshelf with adjustable shelves, perfect for home office or living room.",
    price: 189.99,
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop",
    category: "Furniture",
    brand: "Wayfair",
    countInStock: 15
  },
  {
    name: "Queen Size Bed Frame",
    description: "Modern platform bed frame with upholstered headboard and under-bed storage.",
    price: 599.99,
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop",
    category: "Furniture",
    brand: "Ashley Furniture",
    countInStock: 12
  },
  {
    name: "Coffee Table Set",
    description: "Glass-top coffee table with matching side tables, modern design for living room.",
    price: 349.99,
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop",
    category: "Furniture",
    brand: "CB2",
    countInStock: 18
  },
  {
    name: "Wardrobe Closet",
    description: "Large wardrobe with hanging space, drawers, and mirror door for bedroom storage.",
    price: 899.99,
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop",
    category: "Furniture",
    brand: "IKEA",
    countInStock: 10
  },
  {
    name: "Accent Chair",
    description: "Stylish accent chair with velvet upholstery and wooden legs, perfect for reading nook.",
    price: 249.99,
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop",
    category: "Furniture",
    brand: "Target",
    countInStock: 22
  },

  // Books Category (8+ items)
  {
    name: "Programming Fundamentals",
    description: "Comprehensive guide to programming concepts with practical examples and exercises.",
    price: 49.99,
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=400&fit=crop",
    category: "Books",
    brand: "O'Reilly Media",
    countInStock: 30,
    featured: true
  },
  {
    name: "Mystery Novel Collection",
    description: "Bestselling mystery novels bundle featuring award-winning authors and gripping stories.",
    price: 34.99,
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=400&fit=crop",
    category: "Books",
    brand: "Penguin Random House",
    countInStock: 25
  },
  {
    name: "Cookbook: Healthy Recipes",
    description: "Collection of 200+ healthy recipes with nutritional information and cooking tips.",
    price: 29.99,
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=400&fit=crop",
    category: "Books",
    brand: "Williams Sonoma",
    countInStock: 35
  },
  {
    name: "Self-Help: Productivity",
    description: "Guide to improving productivity and time management with proven strategies.",
    price: 24.99,
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=400&fit=crop",
    category: "Books",
    brand: "Simon & Schuster",
    countInStock: 40
  },
  {
    name: "Children's Picture Books",
    description: "Set of 10 colorful picture books for children ages 3-8 with educational stories.",
    price: 39.99,
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=400&fit=crop",
    category: "Books",
    brand: "Scholastic",
    countInStock: 28
  },
  {
    name: "Science Fiction Classics",
    description: "Collection of classic sci-fi novels from renowned authors like Asimov and Clarke.",
    price: 44.99,
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=400&fit=crop",
    category: "Books",
    brand: "Vintage Books",
    countInStock: 20
  },
  {
    name: "Art History Textbook",
    description: "Comprehensive art history textbook with high-quality images and detailed analysis.",
    price: 89.99,
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=400&fit=crop",
    category: "Books",
    brand: "Thames & Hudson",
    countInStock: 15
  },
  {
    name: "Biography: Inspirational Leaders",
    description: "Biographies of world leaders and innovators who changed history.",
    price: 32.99,
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=400&fit=crop",
    category: "Books",
    brand: "HarperCollins",
    countInStock: 22
  }
];

export default additionalProducts;
