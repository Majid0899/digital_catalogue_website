import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Category from './models/Category.js';
import Product from './models/Product.js';

dotenv.config();

/* ---------- Slug Helper ---------- */
const slugify = (text) => {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
};

/* ---------- Universal Unique Slug Generator ---------- */
const generateUniqueSlug = async (Model, name) => {
  const baseSlug = slugify(name);
  let slug = baseSlug;
  let counter = 1;

  while (await Model.findOne({ slug })) {
    slug = `${baseSlug}-${counter}`;
    counter++;
  }

  return slug;
};

/* ---------- Categories ---------- */
const categories = [
  {
    name: 'Solar Panels',
    description: 'High-efficiency solar panels for residential and commercial use',
    icon: '☀️',
    sortOrder: 1
  },
  {
    name: 'Solar Inverters',
    description: 'Advanced solar inverters for optimal energy conversion',
    icon: '⚡',
    sortOrder: 2
  },
  {
    name: 'Solar Water Heaters',
    description: 'Energy-efficient solar water heating systems',
    icon: '💧',
    sortOrder: 3
  },
  {
    name: 'Solar Batteries',
    description: 'High-capacity energy storage solutions',
    icon: '🔋',
    sortOrder: 4
  },
  {
    name: 'Solar Accessories',
    description: 'Complete range of solar installation accessories',
    icon: '🔧',
    sortOrder: 5
  },
  {
    name: 'Solar Street Lights',
    description: 'Energy-saving solar powered street lighting solutions',
    icon: '💡',
    sortOrder: 6
  }
];

const seedDatabase = async () => {
  try {
    console.log('🔄 Connecting to database...');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Database connected');

    /* ---------- Clear Old Data ---------- */
    console.log('🗑️ Clearing existing data...');
    await Category.deleteMany({});
    await Product.deleteMany({});
    console.log('✅ Existing data cleared');

    /* ---------- Create Categories ---------- */
    console.log('📁 Creating categories...');

    const categoriesWithSlug = [];

    for (const cat of categories) {
      const slug = await generateUniqueSlug(Category, cat.name);

      categoriesWithSlug.push({
        ...cat,
        slug
      });
    }

    const createdCategories = await Category.insertMany(categoriesWithSlug);

    console.log(`✅ Created ${createdCategories.length} categories`);

    /* ---------- Create Products ---------- */
    console.log('📦 Creating products...');

    const products = [];

    const getCategoryId = (name) =>
      createdCategories.find(c => c.name === name)._id;

    products.push(

  /* Solar Panels */
  {
    name: 'Monocrystalline Solar Panel 550W',
    description: 'High-efficiency monocrystalline solar panel with 21.5% efficiency rating.',
    shortDescription: 'High-efficiency 550W monocrystalline panel',
    category: getCategoryId('Solar Panels'),
    images: [{ url: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800', alt: 'Solar Panel', isPrimary: true }],
    modelNumber: 'GPT-MONO-550',
    isFeatured: true
  },

  {
    name: 'Polycrystalline Solar Panel 450W',
    description: 'Cost-effective polycrystalline solar panel.',
    shortDescription: 'Reliable 450W panel',
    category: getCategoryId('Solar Panels'),
    images: [{ url: 'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=800', alt: 'Solar Panel', isPrimary: true }],
    modelNumber: 'GPT-POLY-450',
     isFeatured: true
  },

  {
    name: 'Bifacial Solar Panel 600W',
    description: 'Advanced bifacial panel capturing sunlight from both sides.',
    shortDescription: '600W bifacial solar panel',
    category: getCategoryId('Solar Panels'),
    images: [{ url: 'https://images.unsplash.com/photo-1497440001374-f26997328c1b?w=800', alt: 'Bifacial Panel', isPrimary: true }],
    modelNumber: 'GPT-BI-600'
  },

  /* Solar Inverters */
  {
    name: 'String Inverter 10kW',
    description: 'Advanced string inverter with MPPT technology.',
    shortDescription: '10kW string inverter',
    category: getCategoryId('Solar Inverters'),
    images: [{ url: 'https://images.unsplash.com/photo-1624397640148-949b1732bb0a?w=800', alt: 'Inverter', isPrimary: true }],
    modelNumber: 'GPT-INV-10K'
  },

  {
    name: 'Hybrid Solar Inverter 5kW',
    description: 'Hybrid inverter supporting grid and battery.',
    shortDescription: '5kW hybrid inverter',
    category: getCategoryId('Solar Inverters'),
    images: [{ url: 'https://images.unsplash.com/photo-1581093458791-9d42fbb3e8c6?w=800', alt: 'Hybrid Inverter', isPrimary: true }],
    modelNumber: 'GPT-HYB-5K',
     isFeatured: true
  },

  {
    name: 'Micro Inverter 1kW',
    description: 'Compact micro inverter for small systems.',
    shortDescription: '1kW micro inverter',
    category: getCategoryId('Solar Inverters'),
    images: [{ url: 'https://images.unsplash.com/photo-1592833159053-dbd2d0e21c10?w=800', alt: 'Micro Inverter', isPrimary: true }],
    modelNumber: 'GPT-MICRO-1K'
  },

  /* Solar Water Heaters */
  {
    name: 'Solar Water Heater 200L',
    description: 'Efficient 200L solar water heater.',
    shortDescription: '200L water heater',
    category: getCategoryId('Solar Water Heaters'),
    images: [{ url: 'https://images.unsplash.com/photo-1581092919532-7146ff1b76cb?w=800', alt: 'Water Heater', isPrimary: true }],
    modelNumber: 'GPT-SWH-200',
     isFeatured: true
  },

  {
    name: 'Solar Water Heater 300L',
    description: 'Large capacity solar water heater.',
    shortDescription: '300L water heater',
    category: getCategoryId('Solar Water Heaters'),
    images: [{ url: 'https://images.unsplash.com/photo-1595433707802-4976d2a5bcb9?w=800', alt: 'Water Heater', isPrimary: true }],
    modelNumber: 'GPT-SWH-300'
  },

  /* Solar Batteries */
  {
    name: 'Lithium Solar Battery 5kWh',
    description: 'High-performance lithium battery storage.',
    shortDescription: '5kWh lithium battery',
    category: getCategoryId('Solar Batteries'),
    images: [{ url: 'https://images.unsplash.com/photo-1603732551681-8d1d1b1d6c88?w=800', alt: 'Battery', isPrimary: true }],
    modelNumber: 'GPT-LITH-5'
  },

  {
    name: 'Lithium Solar Battery 10kWh',
    description: 'Large storage lithium battery.',
    shortDescription: '10kWh lithium battery',
    category: getCategoryId('Solar Batteries'),
    images: [{ url: 'https://images.unsplash.com/photo-1614680376593-902f74cf0d41?w=800', alt: 'Battery', isPrimary: true }],
    modelNumber: 'GPT-LITH-10'
  },

  /* Accessories */
  {
    name: 'Solar Mounting Structure',
    description: 'Durable mounting structure for panels.',
    shortDescription: 'Panel mounting structure',
    category: getCategoryId('Solar Accessories'),
    images: [{ url: 'https://images.unsplash.com/photo-1559302995-0e8d29a9c6b0?w=800', alt: 'Mounting', isPrimary: true }],
    modelNumber: 'GPT-MOUNT-01'
  },

  {
    name: 'Solar DC Cable Set',
    description: 'High quality solar DC cables.',
    shortDescription: 'DC cable set',
    category: getCategoryId('Solar Accessories'),
    images: [{ url: 'https://images.unsplash.com/photo-1581093450021-4a7360e9a79d?w=800', alt: 'Cable', isPrimary: true }],
    modelNumber: 'GPT-CABLE-DC',
     isFeatured: true
  },

  /* Street Lights */
  {
    name: 'Solar LED Street Light 60W',
    description: 'Energy-efficient LED street light.',
    shortDescription: '60W street light',
    category: getCategoryId('Solar Street Lights'),
    images: [{ url: 'https://images.unsplash.com/photo-1509395176047-4a66953fd231?w=800', alt: 'Street Light', isPrimary: true }],
    modelNumber: 'GPT-ST-60'
  },

  {
    name: 'Solar LED Street Light 100W',
    description: 'High power solar street light.',
    shortDescription: '100W street light',
    category: getCategoryId('Solar Street Lights'),
    images: [{ url: 'https://images.unsplash.com/photo-1518306727298-4c17e1bf6948?w=800', alt: 'Street Light', isPrimary: true }],
    modelNumber: 'GPT-ST-100',
     isFeatured: true
  },

  {
    name: 'All-in-One Solar Street Light 80W',
    description: 'Compact all-in-one solar street lighting system.',
    shortDescription: '80W all-in-one street light',
    category: getCategoryId('Solar Street Lights'),
    images: [{ url: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800', alt: 'Street Light', isPrimary: true }],
    modelNumber: 'GPT-ST-AIO-80'
  }

);



    /* ---------- Add Product Slugs ---------- */
    const productsWithSlug = [];

    for (const product of products) {
      const slug = await generateUniqueSlug(Product, product.name);

      productsWithSlug.push({
        ...product,
        slug
      });
    }

    const createdProducts = await Product.insertMany(productsWithSlug);

    console.log(`✅ Created ${createdProducts.length} products`);

    console.log('🎉 Database seeding completed successfully!');
    console.log(`📊 Categories: ${createdCategories.length}`);
    console.log(`📊 Products: ${createdProducts.length}`);

    process.exit(0);

  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
