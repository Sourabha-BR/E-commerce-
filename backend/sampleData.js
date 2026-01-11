// Sample product data for each category
import additionalProducts from './additionalCategories.js';

const sampleProducts = [
  // Fashion Category (8+ items)
  {
    name: "Men's Classic Denim Jacket",
    description: "Premium quality denim jacket with classic fit and modern styling. Perfect for casual and semi-formal occasions.",
    price: 89.99,
    image: "https://www.alamodelabel.in/cdn/shop/files/CAC1064B-887B-47A4-AFE9-E0AF3E8ABC94_600x.jpg?v=1735462057",
    category: "Fashion",
    brand: "Levi's",
    countInStock: 25,
    featured: true
  },
  {
    name: "Women's Floral Summer Dress",
    description: "Elegant floral print dress made from breathable cotton blend. Perfect for summer occasions.",
    price: 65.99,
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=400&fit=crop",
    category: "Fashion",
    brand: "Zara",
    countInStock: 18
  },
  {
    name: "Unisex Cotton T-Shirt",
    description: "Comfortable 100% cotton t-shirt available in multiple colors. Classic fit for everyday wear.",
    price: 24.99,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop",
    category: "Fashion",
    brand: "H&M",
    countInStock: 50
  },
  {
    name: "Designer Leather Handbag",
    description: "Genuine leather handbag with multiple compartments. Elegant design suitable for work and casual use.",
    price: 149.99,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop",
    category: "Fashion",
    brand: "Coach",
    countInStock: 12
  },
  {
    name: "Men's Formal Blazer",
    description: "Tailored fit blazer perfect for business meetings and formal events. Made from premium wool blend.",
    price: 199.99,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
    category: "Fashion",
    brand: "Hugo Boss",
    countInStock: 8
  },
  {
    name: "Women's Skinny Jeans",
    description: "High-waisted skinny jeans with stretch fabric for comfort and style. Available in multiple washes.",
    price: 79.99,
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400&h=400&fit=crop",
    category: "Fashion",
    brand: "Gap",
    countInStock: 30
  },
  {
    name: "Casual Sneakers",
    description: "Comfortable canvas sneakers perfect for daily wear. Classic design with modern comfort features.",
    price: 69.99,
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=400&fit=crop",
    category: "Fashion",
    brand: "Converse",
    countInStock: 22
  },
  {
    name: "Silk Scarf Collection",
    description: "Luxurious silk scarf with artistic print. Perfect accessory to elevate any outfit.",
    price: 45.99,
    image: "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=400&h=400&fit=crop",
    category: "Fashion",
    brand: "Hermès",
    countInStock: 15
  },

  // Mobiles Category (8+ items)
  {
    name: "iPhone 15 Pro Max",
    description: "Latest iPhone with A17 Pro chip, titanium design, and advanced camera system. 256GB storage.",
    price: 1199.99,
    image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=400&fit=crop",
    category: "Mobiles",
    brand: "Apple",
    countInStock: 15,
    featured: true
  },
  {
    name: "Samsung Galaxy S24 Ultra",
    description: "Premium Android smartphone with S Pen, 200MP camera, and 12GB RAM. Flagship performance.",
    price: 1099.99,
    image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400&h=400&fit=crop",
    category: "Mobiles",
    brand: "Samsung",
    countInStock: 20
  },
  {
    name: "Google Pixel 8 Pro",
    description: "AI-powered photography with Google's latest Tensor chip. Pure Android experience with 5 years updates.",
    price: 899.99,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=400&fit=crop",
    category: "Mobiles",
    brand: "Google",
    countInStock: 18
  },
  {
    name: "OnePlus 12",
    description: "Flagship killer with Snapdragon 8 Gen 3, 100W fast charging, and premium build quality.",
    price: 799.99,
    image: "https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=400&h=400&fit=crop",
    category: "Mobiles",
    brand: "OnePlus",
    countInStock: 25
  },
  {
    name: "Xiaomi 14 Ultra",
    description: "Photography-focused smartphone with Leica cameras and flagship Snapdragon processor.",
    price: 749.99,
    image: "https://images.unsplash.com/photo-1556656793-08538906a9f8?w=400&h=400&fit=crop",
    category: "Mobiles",
    brand: "Xiaomi",
    countInStock: 30
  },
  {
    name: "iPhone 14",
    description: "Reliable iPhone with A15 Bionic chip, dual camera system, and all-day battery life.",
    price: 699.99,
    image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400&h=400&fit=crop",
    category: "Mobiles",
    brand: "Apple",
    countInStock: 35
  },
  {
    name: "Samsung Galaxy A54",
    description: "Mid-range smartphone with excellent camera, 5G connectivity, and premium design at affordable price.",
    price: 449.99,
    image: "https://images.unsplash.com/photo-1580910051074-3eb694886505?w=400&h=400&fit=crop",
    category: "Mobiles",
    brand: "Samsung",
    countInStock: 40
  },
  {
    name: "Nothing Phone 2",
    description: "Unique transparent design with Glyph interface, flagship performance, and clean Android experience.",
    price: 599.99,
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=400&fit=crop",
    category: "Mobiles",
    brand: "Nothing",
    countInStock: 22
  },

  // Electronics Category (8+ items)
  {
    name: "MacBook Pro 16-inch M3",
    description: "Professional laptop with M3 Pro chip, 18GB RAM, and stunning Liquid Retina XDR display.",
    price: 2499.99,
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=400&fit=crop",
    category: "Electronics",
    brand: "Apple",
    countInStock: 10,
    featured: true
  },
  {
    name: "Dell XPS 13 Plus",
    description: "Ultra-portable laptop with 12th Gen Intel Core i7, 16GB RAM, and premium build quality.",
    price: 1299.99,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=400&fit=crop",
    category: "Electronics",
    brand: "Dell",
    countInStock: 15
  },
  {
    name: "Sony WH-1000XM5 Headphones",
    description: "Industry-leading noise canceling headphones with 30-hour battery life and premium sound quality.",
    price: 399.99,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
    category: "Electronics",
    brand: "Sony",
    countInStock: 25
  },
  {
    name: "iPad Pro 12.9-inch",
    description: "Powerful tablet with M2 chip, Liquid Retina XDR display, and Apple Pencil support.",
    price: 1099.99,
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&h=400&fit=crop",
    category: "Electronics",
    brand: "Apple",
    countInStock: 18
  },
  {
    name: "Gaming Mechanical Keyboard",
    description: "RGB backlit mechanical keyboard with Cherry MX switches, perfect for gaming and typing.",
    price: 149.99,
    image: "https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=400&h=400&fit=crop",
    category: "Electronics",
    brand: "Corsair",
    countInStock: 30
  },
  {
    name: "4K Webcam",
    description: "Ultra HD webcam with auto-focus, noise reduction, and wide-angle lens for professional streaming.",
    price: 199.99,
    image: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=400&h=400&fit=crop",
    category: "Electronics",
    brand: "Logitech",
    countInStock: 20
  },
  {
    name: "Wireless Gaming Mouse",
    description: "High-precision wireless gaming mouse with customizable RGB lighting and programmable buttons.",
    price: 89.99,
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=400&fit=crop",
    category: "Electronics",
    brand: "Razer",
    countInStock: 35
  },
  {
    name: "Portable SSD 2TB",
    description: "Ultra-fast portable SSD with USB-C connectivity, perfect for content creators and professionals.",
    price: 299.99,
    image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=400&h=400&fit=crop",
    category: "Electronics",
    brand: "Samsung",
    countInStock: 25
  },

  // Beauty Category (8+ items)
  {
    name: "Luxury Skincare Set",
    description: "Complete skincare routine with cleanser, serum, moisturizer, and SPF protection.",
    price: 189.99,
    image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400&h=400&fit=crop",
    category: "Beauty",
    brand: "La Mer",
    countInStock: 15,
    featured: true
  },
  {
    name: "Professional Makeup Brush Set",
    description: "12-piece professional makeup brush set with premium synthetic bristles and elegant case.",
    price: 79.99,
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=400&h=400&fit=crop",
    category: "Beauty",
    brand: "MAC",
    countInStock: 25
  },
  {
    name: "Anti-Aging Face Serum",
    description: "Vitamin C serum with hyaluronic acid for brighter, younger-looking skin. Dermatologist tested.",
    price: 65.99,
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&h=400&fit=crop",
    category: "Beauty",
    brand: "The Ordinary",
    countInStock: 30
  },
  {
    name: "Matte Lipstick Collection",
    description: "Set of 6 long-lasting matte lipsticks in trending shades. Cruelty-free and vegan formula.",
    price: 89.99,
    image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=400&h=400&fit=crop",
    category: "Beauty",
    brand: "Fenty Beauty",
    countInStock: 20
  },
  {
    name: "Hydrating Face Mask Set",
    description: "Pack of 10 hydrating sheet masks with different ingredients for various skin concerns.",
    price: 29.99,
    image: "https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?w=400&h=400&fit=crop",
    category: "Beauty",
    brand: "Korean Beauty Co",
    countInStock: 40
  },
  {
    name: "Professional Hair Dryer",
    description: "Ionic hair dryer with multiple heat settings and concentrator nozzle for salon-quality results.",
    price: 129.99,
    image: "https://images.unsplash.com/photo-1522338242992-e1a54906a8da?w=400&h=400&fit=crop",
    category: "Beauty",
    brand: "Dyson",
    countInStock: 12
  },
  {
    name: "Eyeshadow Palette",
    description: "35-color eyeshadow palette with matte and shimmer shades for endless creative possibilities.",
    price: 45.99,
    image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=400&h=400&fit=crop",
    category: "Beauty",
    brand: "Urban Decay",
    countInStock: 18
  },
  {
    name: "Luxury Perfume",
    description: "Elegant floral fragrance with notes of jasmine, rose, and vanilla. Long-lasting scent.",
    price: 149.99,
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=400&h=400&fit=crop",
    category: "Beauty",
    brand: "Chanel",
    countInStock: 8
  },

  // Appliances Category (8+ items)
  {
    name: "Smart Refrigerator",
    description: "Energy-efficient smart refrigerator with Wi-Fi connectivity and temperature control app.",
    price: 1299.99,
    image: "https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?w=400&h=400&fit=crop",
    category: "Appliances",
    brand: "Samsung",
    countInStock: 8,
    featured: true
  },
  {
    name: "Front Load Washing Machine",
    description: "High-efficiency front load washer with steam cleaning and multiple wash cycles.",
    price: 799.99,
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop",
    category: "Appliances",
    brand: "LG",
    countInStock: 12
  },
  {
    name: "Air Fryer Oven",
    description: "Multi-function air fryer oven with convection cooking and digital controls.",
    price: 199.99,
    image: "https://images.unsplash.com/photo-1585515656973-a0e7bb4d0f0b?w=400&h=400&fit=crop",
    category: "Appliances",
    brand: "Ninja",
    countInStock: 25
  },
  {
    name: "Robot Vacuum Cleaner",
    description: "Smart robot vacuum with mapping technology and app control for automated cleaning.",
    price: 349.99,
    image: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&h=400&fit=crop",
    category: "Appliances",
    brand: "Roomba",
    countInStock: 18
  },
  {
    name: "Microwave Oven",
    description: "Countertop microwave with sensor cooking and easy-clean interior.",
    price: 129.99,
    image: "https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?w=400&h=400&fit=crop",
    category: "Appliances",
    brand: "Panasonic",
    countInStock: 30
  },
  {
    name: "Coffee Maker Machine",
    description: "Programmable coffee maker with thermal carafe and auto-brew timer.",
    price: 89.99,
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=400&fit=crop",
    category: "Appliances",
    brand: "Cuisinart",
    countInStock: 22
  },
  {
    name: "Stand Mixer",
    description: "Professional stand mixer with multiple attachments for baking and cooking.",
    price: 299.99,
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop",
    category: "Appliances",
    brand: "KitchenAid",
    countInStock: 15
  },
  {
    name: "Dishwasher",
    description: "Energy Star certified dishwasher with quiet operation and multiple wash cycles.",
    price: 649.99,
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=400&fit=crop",
    category: "Appliances",
    brand: "Bosch",
    countInStock: 10
  },

  // Home Category (8+ items)
  {
    name: "Smart Thermostat",
    description: "Wi-Fi enabled smart thermostat with energy-saving features and mobile app control.",
    price: 249.99,
    image: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&h=400&fit=crop",
    category: "Home",
    brand: "Nest",
    countInStock: 20,
    featured: true
  },
  {
    name: "LED Smart Bulbs Set",
    description: "Pack of 4 color-changing LED smart bulbs with voice control compatibility.",
    price: 59.99,
    image: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=400&h=400&fit=crop",
    category: "Home",
    brand: "Philips Hue",
    countInStock: 35
  },
  {
    name: "Security Camera System",
    description: "Wireless security camera system with night vision and cloud storage.",
    price: 399.99,
    image: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&h=400&fit=crop",
    category: "Home",
    brand: "Ring",
    countInStock: 15
  },
  {
    name: "Air Purifier",
    description: "HEPA air purifier with smart sensors and quiet operation for large rooms.",
    price: 299.99,
    image: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&h=400&fit=crop",
    category: "Home",
    brand: "Dyson",
    countInStock: 18
  },
  {
    name: "Smart Door Lock",
    description: "Keyless smart door lock with fingerprint and app access control.",
    price: 199.99,
    image: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&h=400&fit=crop",
    category: "Home",
    brand: "August",
    countInStock: 12
  },
  {
    name: "Decorative Wall Art Set",
    description: "Modern abstract wall art set of 3 pieces, perfect for living room decoration.",
    price: 79.99,
    image: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400&h=400&fit=crop",
    category: "Home",
    brand: "Modern Art Co",
    countInStock: 25
  },
  {
    name: "Essential Oil Diffuser",
    description: "Ultrasonic essential oil diffuser with LED lights and timer settings.",
    price: 49.99,
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=400&fit=crop",
    category: "Home",
    brand: "URPOWER",
    countInStock: 30
  },
  {
    name: "Smart Smoke Detector",
    description: "Wi-Fi connected smoke and carbon monoxide detector with smartphone alerts.",
    price: 119.99,
    image: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&h=400&fit=crop",
    category: "Home",
    brand: "Nest Protect",
    countInStock: 22
  }
];

// Merge with additional categories
const allProducts = [...sampleProducts, ...additionalProducts];

export default allProducts;
