import { Product, Review, Specification } from './types';

const generateReviews = (count: number): Review[] => {
  const users = ['Alex M.', 'Sarah J.', 'Michael K.', 'Emily R.', 'David L.', 'Jessica W.', 'Chris P.', 'Anna S.'];
  const comments = [
    'Absolutely amazing product! Exceeded my expectations.',
    'Great value for money. Highly recommended.',
    'Quality is top-notch. Will definitely buy again.',
    'Fast shipping and excellent customer service.',
    'A bit expensive but worth every penny.',
    'The design is sleek and modern. Love it!',
    'Works perfectly as described. No issues so far.',
    'Best purchase I have made this year.'
  ];

  return Array.from({ length: count }, (_, i) => ({
    id: `r${i}`,
    user: users[Math.floor(Math.random() * users.length)],
    rating: 4 + Math.random(),
    comment: comments[Math.floor(Math.random() * comments.length)],
    date: '2026-02-' + (10 + Math.floor(Math.random() * 18))
  }));
};

const generateSpecs = (category: string): Specification[] => {
  if (category === 'Electronics') {
    return [
      { label: 'Brand', value: 'Premium Tech' },
      { label: 'Warranty', value: '2 Years International' },
      { label: 'Material', value: 'Aluminum & Glass' },
      { label: 'Battery', value: 'Up to 20 Hours' }
    ];
  } else if (category === 'Fashion') {
    return [
      { label: 'Material', value: '100% Organic Cotton' },
      { label: 'Fit', value: 'Regular Fit' },
      { label: 'Care', value: 'Machine Washable' },
      { label: 'Origin', value: 'Italy' }
    ];
  } else {
    return [
      { label: 'Material', value: 'Stainless Steel' },
      { label: 'Capacity', value: '2.5 Liters' },
      { label: 'Power', value: '1200 Watts' },
      { label: 'Safety', value: 'Auto Shut-off' }
    ];
  }
};

const generateFeatures = (category: string): string[] => {
  if (category === 'Electronics') {
    return ['Smart connectivity', 'Energy efficient', 'High-speed performance', 'Sleek design'];
  } else if (category === 'Fashion') {
    return ['Premium quality fabric', 'Breathable material', 'Modern aesthetic', 'Durable stitching'];
  } else {
    return ['Easy to clean', 'Ergonomic handle', 'Heat resistant', 'Compact storage'];
  }
};

const getKeyword = (name: string, category: string) => {
  const lowerName = name.toLowerCase();
  if (lowerName.includes('iphone') || lowerName.includes('smartphone')) return 'iphone';
  if (lowerName.includes('laptop') || lowerName.includes('ultrabook')) return 'laptop';
  if (lowerName.includes('headphones')) return 'headphones';
  if (lowerName.includes('watch')) return 'smartwatch';
  if (lowerName.includes('camera')) return 'camera';
  if (lowerName.includes('tablet')) return 'tablet';
  if (lowerName.includes('speaker')) return 'speaker';
  if (lowerName.includes('mouse')) return 'mouse';
  if (lowerName.includes('keyboard')) return 'keyboard';
  if (lowerName.includes('monitor')) return 'monitor';
  if (lowerName.includes('drone')) return 'drone';
  if (lowerName.includes('hub')) return 'smarthome';
  if (lowerName.includes('ssd')) return 'ssd';
  if (lowerName.includes('power bank')) return 'powerbank';
  if (lowerName.includes('vr headset')) return 'vr';
  if (lowerName.includes('bulb')) return 'ledbulb';
  if (lowerName.includes('doorbell')) return 'doorbell';
  if (lowerName.includes('wi-fi')) return 'router';
  if (lowerName.includes('graphic tablet')) return 'graphic-tablet';
  if (lowerName.includes('e-reader')) return 'ereader';
  if (lowerName.includes('docking')) return 'docking-station';
  if (lowerName.includes('earbuds')) return 'earbuds';
  if (lowerName.includes('scale')) return 'smart-scale';
  if (lowerName.includes('fitness tracker')) return 'fitness-tracker';
  if (lowerName.includes('projector')) return 'projector';
  if (lowerName.includes('microphone')) return 'microphone';
  if (lowerName.includes('webcam')) return 'webcam';
  if (lowerName.includes('chair')) return 'gaming-chair';
  if (lowerName.includes('plug')) return 'smart-plug';
  
  if (lowerName.includes('jacket')) return 'jacket';
  if (lowerName.includes('denim') || lowerName.includes('jeans')) return 'jeans';
  if (lowerName.includes('sneakers') || lowerName.includes('shoes')) return 'sneakers';
  if (lowerName.includes('sweater')) return 'sweater';
  if (lowerName.includes('dress')) return 'dress';
  if (lowerName.includes('sunglasses')) return 'sunglasses';
  if (lowerName.includes('bag') || lowerName.includes('backpack')) return 'bag';
  if (lowerName.includes('overcoat')) return 'overcoat';
  if (lowerName.includes('tee') || lowerName.includes('shirt')) return 'shirt';
  if (lowerName.includes('belt')) return 'belt';
  if (lowerName.includes('leggings')) return 'leggings';
  if (lowerName.includes('hoodie')) return 'hoodie';
  if (lowerName.includes('scarf')) return 'scarf';
  if (lowerName.includes('blazer')) return 'blazer';
  if (lowerName.includes('chinos')) return 'chinos';
  if (lowerName.includes('beanie')) return 'beanie';
  if (lowerName.includes('wallet')) return 'wallet';
  if (lowerName.includes('trench')) return 'trench-coat';
  if (lowerName.includes('shorts')) return 'shorts';
  
  if (lowerName.includes('fryer')) return 'airfryer';
  if (lowerName.includes('coffee')) return 'coffeemaker';
  if (lowerName.includes('mixer') || lowerName.includes('grinder')) return 'mixer';
  if (lowerName.includes('blender')) return 'blender';
  if (lowerName.includes('cooker')) return 'rice-cooker';
  if (lowerName.includes('kettle')) return 'kettle';
  if (lowerName.includes('toaster')) return 'toaster';
  if (lowerName.includes('microwave')) return 'microwave';
  if (lowerName.includes('cookware') || lowerName.includes('pan')) return 'cookware';
  if (lowerName.includes('table')) return 'dining-table';
  if (lowerName.includes('sofa')) return 'sofa';
  if (lowerName.includes('sheets')) return 'bed-sheets';
  if (lowerName.includes('pillow')) return 'pillow';
  if (lowerName.includes('clock')) return 'wall-clock';
  if (lowerName.includes('lamp')) return 'table-lamp';
  if (lowerName.includes('vacuum')) return 'vacuum-cleaner';
  if (lowerName.includes('purifier')) return 'water-purifier';
  if (lowerName.includes('containers')) return 'storage-containers';
  if (lowerName.includes('cooktop')) return 'induction-cooktop';
  if (lowerName.includes('dishwasher')) return 'dishwasher';
  if (lowerName.includes('iron')) return 'steam-iron';
  if (lowerName.includes('conditioner')) return 'air-conditioner';
  if (lowerName.includes('refrigerator')) return 'refrigerator';
  if (lowerName.includes('washing machine')) return 'washing-machine';
  if (lowerName.includes('fan')) return 'ceiling-fan';
  if (lowerName.includes('grill')) return 'electric-grill';
  if (lowerName.includes('processor')) return 'food-processor';

  return category.toLowerCase().split(' ')[0];
};

export const products: Product[] = [
  // Electronics (30 products)
  ...Array.from({ length: 30 }, (_, i) => {
    const id = `e${i + 1}`;
    const originalPrice = 100 + Math.floor(Math.random() * 2000);
    const discountPercentage = 10 + Math.floor(Math.random() * 40);
    const price = Math.floor(originalPrice * (1 - discountPercentage / 100));
    const names = [
      'Pro Smartphone X', 'UltraBook Pro 14', 'Noise-Cancelling Headphones', 'Smart Watch Series 9',
      '4K Mirrorless Camera', 'Gaming Tablet Pro', 'Bluetooth Speaker Max', 'Wireless Gaming Mouse',
      'Mechanical Keyboard', '27" 4K Monitor', 'Action Camera 4K', 'Pro Drone Quad',
      'Smart Home Hub', 'External SSD 2TB', 'Power Bank 20000mAh', 'VR Headset Elite',
      'Smart LED Bulb Kit', 'Video Doorbell Pro', 'Mesh Wi-Fi System', 'Graphic Tablet',
      'E-Reader Paperwhite', 'USB-C Docking Station', 'Wireless Earbuds Pro', 'Smart Scale',
      'Fitness Tracker', 'Portable Projector', 'Microphone Pro', 'Webcam 4K',
      'Gaming Chair Elite', 'Smart Plug Mini'
    ];
    const brands = ['TechNova', 'Quantum', 'Sonic', 'Aura', 'Vision', 'Nexus', 'Pulse', 'Apex'];
    const name = names[i % names.length];
    const keyword = getKeyword(name, 'Electronics');
    
    return {
      id,
      name,
      brand: brands[i % brands.length],
      price,
      originalPrice,
      discountPercentage,
      category: 'Electronics',
      image: `https://loremflickr.com/800/800/${keyword},tech/all`,
      images: [
        `https://loremflickr.com/800/800/${keyword},product/all?lock=1`,
        `https://loremflickr.com/800/800/${keyword},device/all?lock=2`,
        `https://loremflickr.com/800/800/${keyword},gadget/all?lock=3`
      ],
      description: 'Experience the pinnacle of technology with our latest innovation. Designed for performance and style.',
      rating: 4 + Math.random(),
      reviews: 100 + Math.floor(Math.random() * 5000),
      isNew: i < 5,
      isBestseller: i > 25,
      stockStatus: (Math.random() > 0.1 ? 'In Stock' : 'Out of Stock') as 'In Stock' | 'Out of Stock',
      specifications: generateSpecs('Electronics'),
      features: generateFeatures('Electronics'),
      reviewsList: generateReviews(5)
    };
  }),

  // Fashion (30 products)
  ...Array.from({ length: 30 }, (_, i) => {
    const id = `f${i + 1}`;
    const originalPrice = 40 + Math.floor(Math.random() * 500);
    const discountPercentage = 10 + Math.floor(Math.random() * 60);
    const price = Math.floor(originalPrice * (1 - discountPercentage / 100));
    const names = [
      'Classic Leather Jacket', 'Slim Fit Denim', 'Premium White Sneakers', 'Cashmere Sweater',
      'Floral Summer Dress', 'Aviator Sunglasses', 'Leather Crossbody Bag', 'Wool Overcoat',
      'Running Performance Tee', 'Minimalist Watch', 'Silk Evening Gown', 'Linen Button-Down',
      'Suede Chelsea Boots', 'Quilted Puffer Vest', 'Wide Brim Straw Hat', 'Full-Grain Leather Belt',
      'High-Waist Yoga Leggings', 'Graphic Print Hoodie', 'Hand-Painted Silk Scarf', 'Canvas Backpack',
      'Tailored Blazer', 'Cotton Chinos', 'Velvet Party Dress', 'Sport Running Shoes',
      'Knit Beanie Hat', 'Denim Jacket', 'Polo Shirt', 'Leather Wallet',
      'Rain Trench Coat', 'Active Shorts'
    ];
    const brands = ['Moda', 'Urban', 'Elegance', 'Vogue', 'Stitch', 'Aura', 'Luxe', 'Trend'];
    const name = names[i % names.length];
    const keyword = getKeyword(name, 'Fashion');

    return {
      id,
      name,
      brand: brands[i % brands.length],
      price,
      originalPrice,
      discountPercentage,
      category: 'Fashion',
      image: `https://loremflickr.com/800/800/${keyword},fashion/all`,
      images: [
        `https://loremflickr.com/800/800/${keyword},clothing/all?lock=1`,
        `https://loremflickr.com/800/800/${keyword},style/all?lock=2`,
        `https://loremflickr.com/800/800/${keyword},apparel/all?lock=3`
      ],
      description: 'Elevate your wardrobe with our premium collection. Crafted for comfort and timeless style.',
      rating: 4 + Math.random(),
      reviews: 50 + Math.floor(Math.random() * 3000),
      isNew: i < 5,
      isBestseller: i > 25,
      stockStatus: (Math.random() > 0.1 ? 'In Stock' : 'Out of Stock') as 'In Stock' | 'Out of Stock',
      specifications: generateSpecs('Fashion'),
      features: generateFeatures('Fashion'),
      reviewsList: generateReviews(5)
    };
  }),

  // Home & Appliances (30 products)
  ...Array.from({ length: 30 }, (_, i) => {
    const id = `h${i + 1}`;
    const originalPrice = 20 + Math.floor(Math.random() * 1000);
    const discountPercentage = 10 + Math.floor(Math.random() * 50);
    const price = Math.floor(originalPrice * (1 - discountPercentage / 100));
    const names = [
      'Air Fryer Max', 'Coffee Maker Pro', 'Mixer Grinder Elite', 'High-Speed Blender',
      'Rice Cooker Smart', 'Electric Kettle Pro', '2-Slice Toaster', 'Microwave Oven',
      'Cookware Set (10-Piece)', 'Non-Stick Frying Pan', 'Dining Table Set', 'Ergonomic Office Chair',
      'Luxury Sofa Set', 'Premium Bed Sheets', 'Memory Foam Pillow Set', 'Modern Wall Clock',
      'Smart Table Lamp', 'Cordless Vacuum Cleaner', 'Water Purifier Pro', 'Storage Containers Set',
      'Induction Cooktop', 'Dishwasher Elite', 'Steam Iron Pro', 'Air Conditioner Split',
      'Refrigerator Double Door', 'Washing Machine Front Load', 'Ceiling Fan High Speed', 'Hand Mixer',
      'Food Processor', 'Electric Grill'
    ];
    const brands = ['HomePro', 'ChefElite', 'PureAir', 'Comfort', 'Lumina', 'EcoLiving', 'KitchenWiz', 'Decor'];
    const name = names[i % names.length];
    const keyword = getKeyword(name, 'Home & Appliances');

    return {
      id,
      name,
      brand: brands[i % brands.length],
      price,
      originalPrice,
      discountPercentage,
      category: 'Home & Appliances',
      image: `https://loremflickr.com/800/800/${keyword},home/all`,
      images: [
        `https://loremflickr.com/800/800/${keyword},appliance/all?lock=1`,
        `https://loremflickr.com/800/800/${keyword},interior/all?lock=2`,
        `https://loremflickr.com/800/800/${keyword},kitchen/all?lock=3`
      ],
      description: 'Transform your living space with our curated home essentials. Quality meets functionality for a modern lifestyle.',
      rating: 4 + Math.random(),
      reviews: 80 + Math.floor(Math.random() * 4000),
      isNew: i < 5,
      isBestseller: i > 25,
      stockStatus: (Math.random() > 0.1 ? 'In Stock' : 'Out of Stock') as 'In Stock' | 'Out of Stock',
      specifications: generateSpecs('Home & Appliances'),
      features: generateFeatures('Home & Appliances'),
      reviewsList: generateReviews(5)
    };
  })
];
