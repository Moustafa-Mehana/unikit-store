const CS_IMG = 'asset/Faculty.product/CS/';

export const computerScience = {
  id: 'computer-science',
  name: 'Computer Science',
  tagline: 'Code • Create • Innovate',
  description: 'Everything you need for programming, networking and robotics.',

  departments: [
    'Software Engineering',
    'Information Systems',
    'Artificial Intelligence',
    'Networks & Security'
  ],

  icon: '<rect x="6" y="6" width="12" height="12" rx="2"/>',

  // Hero Images
  heroPhotos: [
    CS_IMG + 'Kits - SparkFun Electronics/imgi_114_23551-Raspberry-Pi-5-8G-feature_2.jpg',
    CS_IMG + 'Bluetooth - IoT & Wireless - SparkFun Electronics/imgi_145_DEV-23484-Pro-Micro-ESP32-C3-Feature.jpg',
    CS_IMG + 'Displays - SparkFun Electronics/imgi_125_28380-display-ili9341-touch-32-feature_1.jpg'
  ],

  products: [

    // ===== FEATURED PRODUCTS =====

    {
      id: 'cs-01',
      faculty: 'computer-science',
      name: 'Raspberry Pi Board',
      department: 'Software Engineering',
      price: 3200,
      stock: 20,
      rating: 4.8,
      reviews: 128,
      featured: true,
      photo: CS_IMG + 'Kits - SparkFun Electronics/imgi_114_23551-Raspberry-Pi-5-8G-feature_2.jpg',
      description: 'Single-board computer for programming projects.',
      specs: { 'Type': 'Single-board computer' },
      usedIn: ['Programming', 'Embedded Systems']
    },

    {
      id: 'cs-02',
      faculty: 'computer-science',
      name: 'ESP32 Development Board',
      department: 'Artificial Intelligence',
      price: 450,
      stock: 15,
      rating: 4.7,
      reviews: 25,
      featured: true,
      photo: CS_IMG + 'Bluetooth - IoT & Wireless - SparkFun Electronics/imgi_145_DEV-23484-Pro-Micro-ESP32-C3-Feature.jpg',
      description: 'Development board for IoT and electronics projects.',
      specs: { 'Type': 'ESP32 board' },
      usedIn: ['IoT', 'Embedded Systems']
    },

    {
      id: 'cs-03',
      faculty: 'computer-science',
      name: 'Sensor Starter Kit',
      department: 'Information Systems',
      price: 380,
      stock: 10,
      rating: 4.5,
      reviews: 18,
      featured: true,
      photo: CS_IMG + 'Environmental Sensors - Sensors - SparkFun Electronics/imgi_124_30715-agxrp-pump-sensor-expansion-diy-feature.jpg',
      description: 'Sensors for practical technology projects.',
      specs: { 'Type': 'Sensor kit' },
      usedIn: ['IoT Projects']
    },

    {
      id: 'cs-04',
      faculty: 'computer-science',
      name: 'Arduino Inventor Kit',
      department: 'Artificial Intelligence',
      price: 1000,
      stock: 5,
      rating: 4.7,
      reviews: 22,
      featured: true,
      photo: CS_IMG + 'RFID - Sensors - SparkFun Electronics/imgi_87_29326-sik-box-feature.jpg',
      description: 'Arduino kit for learning electronics and programming.',
      specs: { 'Type': 'Arduino starter kit' },
      usedIn: ['Robotics', 'Embedded Systems']
    },

    // ===== MORE FOR YOUR STUDIES =====

    {
      id: 'cs-05',
      faculty: 'computer-science',
      name: '2.8-inch TFT Display',
      department: 'Software Engineering',
      price: 290,
      stock: 12,
      rating: 4.4,
      reviews: 12,
      featured: false,
      photo: CS_IMG + 'Displays - SparkFun Electronics/imgi_125_28380-display-ili9341-touch-32-feature_1.jpg',
      description: 'Display for microcontroller projects.',
      specs: { 'Size': '2.8 inch' },
      usedIn: ['Embedded Systems']
    },

    {
      id: 'cs-06',
      faculty: 'computer-science',
      name: 'OLED Display Module',
      department: 'Artificial Intelligence',
      price: 350,
      stock: 18,
      rating: 4.6,
      reviews: 14,
      featured: false,
      photo: CS_IMG + 'Displays - SparkFun Electronics/imgi_126_23453-Qwiic-OLED-Feature-WithDisplay.jpg',
      description: 'Small OLED screen for electronic and programming projects.',
      specs: { 'Type': 'OLED Display' },
      usedIn: ['IoT', 'Robotics']
    },

    {
      id: 'cs-07',
      faculty: 'computer-science',
      name: '7-inch Touch Display',
      department: 'Information Systems',
      price: 2200,
      stock: 8,
      rating: 4.5,
      reviews: 16,
      featured: false,
      photo: CS_IMG + 'Displays - SparkFun Electronics/imgi_129_32394-rpi-touch-display-2-feature-screen.jpg',
      description: 'Touchscreen display for Raspberry Pi projects.',
      specs: { 'Size': '7 inch' },
      usedIn: ['Computer Projects', 'Embedded Systems']
    },

    {
      id: 'cs-08',
      faculty: 'computer-science',
      name: 'Mini Speaker',
      department: 'Networks & Security',
      price: 180,
      stock: 0,
      rating: 4.3,
      reviews: 9,
      featured: false,
      photo: CS_IMG +  'Audio - SparkFun Electronics/imgi_67_15350-Thin_Speaker_-_0.5W-02.jpg',
      description: 'Compact speaker for electronics and computer projects.',
      specs: { 'Type': 'Mini Speaker' },
      usedIn: ['Electronics Projects']
    }

  ]
};