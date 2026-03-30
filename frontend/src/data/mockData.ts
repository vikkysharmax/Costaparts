export interface Category {
  id: string;
  name: string;
  image: string;
  description: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  categoryId: string;
  description: string;
  features: string[];
  inStock: boolean;
  sku: string;
}

export const categories: Category[] = [
  {
    id: 'air-brake-wheel',
    name: 'Air Brake & Wheel',
    image: 'https://images.unsplash.com/photo-1601362840469-51e4d8d58785?auto=format&fit=crop&q=80',
    description: 'Brakes, drums, valves, slack adjusters, and nylon tubing.'
  },
  {
    id: 'alignment-shims',
    name: 'Alignment Shims',
    image: '/images/products/shim-1-16.jpg',
    description: 'High-quality alignment shims for accurate truck alignments.'
  },
  {
    id: 'body-cabin',
    name: 'Body & Cabin',
    image: 'https://images.unsplash.com/photo-1581452140669-e58ebc07eb02?auto=format&fit=crop&q=80',
    description: 'Chrome accessories, door parts, and mud flap hangers.'
  },
  {
    id: 'exhaust',
    name: 'Exhaust',
    image: '/images/products/chrome-stack.jpg',
    description: 'Chrome stacks, pipes, clamps, and flex tubing.'
  },
  {
    id: 'steering',
    name: 'Steering',
    image: '/images/products/drag-link.jpg',
    description: 'Cross tubes, drag links, and tie rod ends.'
  },
  {
    id: 'clamps',
    name: 'Clamps',
    image: '/images/products/torque-clamp.jpg',
    description: 'Constant torque, t-bolt, and v-band clamps.'
  }
];

export const products: Product[] = [
  {
    id: '1',
    name: '1/16" Alignment Shim (Pack of 10)',
    price: 45.99,
    image: '/images/products/shim-1-16.jpg',
    categoryId: 'alignment-shims',
    description: 'Precision-engineered 1/16" steel alignment shims for accurate axle alignments on heavy-duty commercial vehicles.',
    features: ['Thickness: 1/16"', 'Material: High-Grade Steel', 'Corrosion-resistant coating'],
    inStock: true,
    sku: 'TSP-SHIM-116'
  },
  {
    id: '2',
    name: '1/32" Alignment Shim (Pack of 10)',
    price: 42.50,
    image: '/images/products/shim-1-32.jpg',
    categoryId: 'alignment-shims',
    description: 'Thin 1/32" alignment shims designed for fine-tuning heavy-duty suspension systems.',
    features: ['Thickness: 1/32"', 'Durable construction', 'Exact fit'],
    inStock: true,
    sku: 'TSP-SHIM-132'
  },
  {
    id: '3',
    name: '1/8" Alignment Shim (Pack of 10)',
    price: 48.00,
    image: '/images/products/shim-1-8.jpg',
    categoryId: 'alignment-shims',
    description: 'Robust 1/8" alignment shims for significant axle correction adjustments.',
    features: ['Thickness: 1/8"', 'Heavy-duty steel', 'Long-lasting performance'],
    inStock: true,
    sku: 'TSP-SHIM-18'
  },
  {
    id: '4',
    name: 'Aluminum Alloy Alignment Shim - Standard',
    price: 15.99,
    image: '/images/products/shim-aluminum.jpg',
    categoryId: 'alignment-shims',
    description: 'Lightweight, high-strength aluminum alloy alignment shim designed for long-lasting durability.',
    features: ['Material: Premium Aluminum Alloy', 'Rust-proof', 'Precision cut'],
    inStock: true,
    sku: 'TSP-SHIM-AL'
  },
  {
    id: '5',
    name: 'Aluminum Alloy Alignment Shim - Heavy Duty',
    price: 18.50,
    image: '/images/products/shim-aluminum-2.jpg',
    categoryId: 'alignment-shims',
    description: 'Extra-strength aluminum alloy shim for demanding heavy-duty applications.',
    features: ['Material: Heavy Duty Aluminum', 'Corrosion resistant', 'High load capacity'],
    inStock: true,
    sku: 'TSP-SHIM-AL-HD'
  },
  {
    id: '6',
    name: 'Tandem Alignment Shim',
    price: 22.00,
    image: '/images/products/shim-tandem.jpg',
    categoryId: 'alignment-shims',
    description: 'Specialized shim for tandem axle alignment procedures.',
    features: ['Designed for tandem axles', 'Easy installation', 'Durable material'],
    inStock: true,
    sku: 'TSP-SHIM-TAN'
  },
  {
    id: '7',
    name: 'Chrome Exhaust Stack - 6" x 60"',
    price: 245.00,
    image: '/images/products/chrome-stack.jpg',
    categoryId: 'exhaust',
    description: 'Premium quality chrome-plated exhaust stack. Delivers a bright, mirror-like finish and excellent durability.',
    features: ['Diameter: 6"', 'Length: 60"', 'Finish: Show-quality Chrome'],
    inStock: true,
    sku: 'TSP-EX-ST660'
  },
  {
    id: '8',
    name: 'Heavy Duty Drag Link',
    price: 185.50,
    image: '/images/products/drag-link.jpg',
    categoryId: 'steering',
    description: 'OEM-grade heavy-duty drag link. Ensures precise steering control and reliability for commercial trucks.',
    features: ['Direct fit replacement', 'Greaseable joints', 'Corrosion-resistant coating'],
    inStock: true,
    sku: 'TSP-ST-DL1'
  },
  {
    id: '9',
    name: 'Mud Flap Hanger - Black Powder Coat',
    price: 45.00,
    image: '/images/products/mud-flap-hanger-black.jpg',
    categoryId: 'body-cabin',
    description: 'Spring-loaded mud flap hanger with a durable black powder-coated finish. Designed to withstand harsh road conditions.',
    features: ['Finish: Black Powder Coat', 'Spring-loaded design', 'Includes mounting hardware'],
    inStock: true,
    sku: 'TSP-BC-MFHB'
  },
  {
    id: '10',
    name: 'Mud Flap Hanger - Chrome Plated',
    price: 65.00,
    image: '/images/products/mud-flap-hanger-chrome.jpg',
    categoryId: 'body-cabin',
    description: 'Premium chrome-plated spring-loaded mud flap hanger for a clean, custom look.',
    features: ['Finish: Chrome Plated', 'Heavy-duty spring', 'Rust resistant'],
    inStock: true,
    sku: 'TSP-BC-MFHC'
  },
  {
    id: '11',
    name: 'Constant Torque Clamp - 3"',
    price: 12.99,
    image: '/images/products/torque-clamp.jpg',
    categoryId: 'clamps',
    description: 'Heavy-duty constant torque clamp. Automatically adjusts to thermal expansion and contraction to prevent leaks.',
    features: ['Size: 3"', 'Material: Stainless Steel', 'Belleville spring design'],
    inStock: true,
    sku: 'TSP-CL-CT3'
  }
];

export const featuredProducts = products.slice(0, 4);