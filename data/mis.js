/*
 * MIS — faculty info + its products
 * Owner: Person 5
 *
 * Used by: faculty.html?f=mis (and any page that needs these products)
 * Photos are in asset/Faculty.product/MIS/ (backpack + notebooks: HOME Page/)
 *
 * stock: a number. 0 = out of stock, 1 to 5 = low stock, more = in stock
 * featured: true = shows in "Featured products", false = "More for your studies"
 */

const MIS_LAPTOPS = 'asset/Faculty.product/MIS/laptops - Google Search/';
const MIS_KEYS = 'asset/Faculty.product/MIS/لوحات مفاتيح كمبيوتر - اتصال لاسلكي، ومزودة بتقنية Bluetooth، وأوتوماتيكة _ Logitech/';
const MIS_HOME = 'asset/Faculty.product/HOME Page/';

export const mis = {
  id: 'mis',
  name: 'MIS',
  tagline: 'Lead • Manage • Grow',
  description: 'Laptops, keyboards and accessories for analytics and systems courses.',
  departments: ['Business Analytics', 'Information Systems', 'Accounting Systems', 'E-Business'],

  // the icon next to the name (the inside of an <svg>)
  icon: '<path d="M3 3v18h18M8 17V9M13 17V5M18 17v-3"/>',

  // the 3 photos in the hero: the big one first
  heroPhotos: [
    MIS_LAPTOPS + 'imgi_252_lenovo-ideapad-slim-3-15irh10-laptop-luna-grey-front-view.jpg',
    MIS_LAPTOPS + 'imgi_244_dell-14S-01.jpg',
    MIS_LAPTOPS + 'imgi_245_hp-omnibook-x-flip-2-in-1-laptop-300x300.webp'
  ],

  products: [
    {
      id: 'mis-01',
      faculty: 'mis',
      name: 'Student laptop 15"',
      department: 'Information Systems',
      price: 24500,
      stock: 14,
      rating: 4.8,
      reviews: 128,
      featured: true,
      photo: MIS_LAPTOPS + 'imgi_252_lenovo-ideapad-slim-3-15irh10-laptop-luna-grey-front-view.jpg',
      description: 'A light 15-inch laptop for programming, databases and everyday study.',
      specs: { 'Screen': '15.6" Full HD', 'Memory': '16 GB', 'Storage': '512 GB SSD' },
      usedIn: ['Database Systems', 'Programming 1']
    },
    {
      id: 'mis-02',
      faculty: 'mis',
      name: 'Business laptop 14"',
      department: 'Business Analytics',
      price: 28900,
      stock: 9,
      rating: 4.7,
      reviews: 64,
      featured: true,
      photo: MIS_LAPTOPS + 'imgi_244_dell-14S-01.jpg',
      description: 'Fast enough for Excel models, Power BI and big data sets.',
      specs: { 'Screen': '14" Full HD', 'Memory': '16 GB', 'Battery': 'Up to 12 hours' },
      usedIn: ['Business Analytics', 'Data Visualization']
    },
    {
      id: 'mis-03',
      faculty: 'mis',
      name: '2-in-1 laptop with pen',
      department: 'E-Business',
      price: 32500,
      stock: 7,
      rating: 4.6,
      reviews: 41,
      featured: true,
      photo: MIS_LAPTOPS + 'imgi_245_hp-omnibook-x-flip-2-in-1-laptop-300x300.webp',
      description: 'Folds into a tablet. Write notes and sketch site layouts with the pen.',
      specs: { 'Screen': '14" touch', 'Pen': 'Included', 'Memory': '16 GB' },
      usedIn: ['E-Commerce', 'Web Design']
    },
    {
      id: 'mis-04',
      faculty: 'mis',
      name: 'Thin laptop 16"',
      department: 'Accounting Systems',
      price: 27800,
      stock: 4,
      rating: 4.5,
      reviews: 37,
      featured: true,
      photo: MIS_LAPTOPS + 'imgi_295_hp-omnibook-3-laptop-ai-16-bw0000ne-1a-300x300.webp',
      description: 'A big 16-inch screen with a number pad — made for spreadsheets.',
      specs: { 'Screen': '16" Full HD', 'Number pad': 'Yes', 'Storage': '512 GB SSD' },
      usedIn: ['Accounting Information Systems', 'Financial Accounting']
    },
    {
      id: 'mis-05',
      faculty: 'mis',
      name: 'Wireless keyboard',
      department: 'Information Systems',
      price: 2950,
      stock: 30,
      rating: 4.7,
      reviews: 88,
      featured: false,
      photo: MIS_KEYS + 'imgi_10_mx-keys-s-keyboard-top-view-graphite-tur.png',
      description: 'Quiet full-size keyboard that connects to 3 devices.',
      specs: { 'Connection': 'Bluetooth + USB', 'Backlight': 'Yes', 'Battery': 'Rechargeable' },
      usedIn: ['Programming 1', 'Systems Analysis']
    },
    {
      id: 'mis-06',
      faculty: 'mis',
      name: 'Ergonomic mouse',
      department: 'Business Analytics',
      price: 2400,
      stock: 25,
      rating: 4.8,
      reviews: 73,
      featured: false,
      photo: MIS_KEYS + 'imgi_22_logitech-navigation-mice-mx-master-4.png',
      description: 'Comfortable mouse with a fast scroll wheel for long spreadsheets.',
      specs: { 'Connection': 'Bluetooth + USB', 'Buttons': '7', 'Battery': 'Rechargeable' },
      usedIn: ['Business Analytics', 'Data Visualization']
    },
    {
      id: 'mis-07',
      faculty: 'mis',
      name: 'Laptop backpack',
      department: 'E-Business',
      price: 650,
      stock: 18,
      rating: 4.4,
      reviews: 52,
      featured: false,
      photo: MIS_HOME + 'bag - Google Search/imgi_179_25940NavyBlue01.webp',
      description: 'Padded backpack that fits a 16-inch laptop and your books.',
      specs: { 'Fits': 'Up to 16" laptop', 'Material': 'Water-resistant' },
      usedIn: ['Every course']
    },
    {
      id: 'mis-08',
      faculty: 'mis',
      name: 'Spiral notebooks',
      department: 'Accounting Systems',
      price: 180,
      stock: 0,
      rating: 4.3,
      reviews: 29,
      featured: false,
      photo: MIS_HOME + 'notebooks - Google Search/imgi_238_Stacked_Notes_Books_12_Colours_2025_Lifestyle_Web_Betsy_Benn_2398bbb8-e3d6-4d8e-b29e-bb2479df2f56.jpg',
      description: 'Pack of colored A5 notebooks — one for every course.',
      specs: { 'Size': 'A5', 'Pages': '100 each' },
      usedIn: ['Every course']
    },
    {
      id: 'mis-09',
      faculty: 'mis',
      name: 'Compact keyboard',
      department: 'E-Business',
      price: 1650,
      stock: 12,
      rating: 4.5,
      reviews: 46,
      featured: false,
      photo: MIS_KEYS + 'imgi_14_pebble-keys-k380s-2-tonal-rose-top-angle-gallery-1-ara.png',
      description: 'Small, light keyboard that works with a laptop, tablet or phone.',
      specs: { 'Connection': 'Bluetooth', 'Battery': '2 years' },
      usedIn: ['E-Commerce']
    },
    {
      id: 'mis-10',
      faculty: 'mis',
      name: 'Ergonomic keyboard',
      department: 'Accounting Systems',
      price: 3900,
      stock: 5,
      rating: 4.6,
      reviews: 21,
      featured: false,
      photo: MIS_KEYS + 'imgi_30_ergo-k860-gallery-1-int-new.png',
      description: 'Split keyboard with a wrist rest for long typing sessions.',
      specs: { 'Connection': 'Bluetooth + USB', 'Wrist rest': 'Yes' },
      usedIn: ['Accounting Information Systems']
    },
    {
      id: 'mis-11',
      faculty: 'mis',
      name: 'Wave keyboard',
      department: 'Business Analytics',
      price: 2700,
      stock: 10,
      rating: 4.4,
      reviews: 18,
      featured: false,
      photo: MIS_KEYS + 'imgi_31_wave-keys-top-angle-graphite-gallery-1-ara.png',
      description: 'Curved keys and a soft palm rest — easy on the hands.',
      specs: { 'Connection': 'Bluetooth + USB', 'Palm rest': 'Yes' },
      usedIn: ['Business Analytics']
    },
    {
      id: 'mis-12',
      faculty: 'mis',
      name: 'Workstation laptop 15"',
      department: 'Information Systems',
      price: 45000,
      stock: 3,
      rating: 4.9,
      reviews: 15,
      featured: false,
      photo: MIS_LAPTOPS + 'imgi_289_HP-ZBook-Power-15-G9-2_640x640_crop_center.webp',
      description: 'Powerful laptop for big databases, virtual machines and graduation projects.',
      specs: { 'Screen': '15.6" Full HD', 'Memory': '32 GB', 'Graphics': 'Dedicated' },
      usedIn: ['Graduation Project', 'Database Systems']
    }
  ]
};
