/*
 * Engineering — faculty info + its products
 * Owner: Person 2
 *
 * Used by: faculty.html?f=engineering (and any page that needs these products)
 * Photos are in asset/Faculty.product/engineer/
 *
 * stock: a number. 0 = out of stock, 1 to 5 = low stock, more = in stock
 * featured: true = shows in "Featured products", false = "More for your studies"
 */

const ENG_IMG = 'asset/Faculty.product/engineer/';

export const engineering = {
  id: 'engineering',
  name: 'Engineering',
  tagline: 'Innovate • Design • Build',
  description: 'Lab instruments, power supplies and the electrical parts on your course list.',
  departments: ['Electrical', 'Mechanical', 'Civil', 'Architecture'],

  // the icon next to the name (the inside of an <svg>)
  icon: '<path d="M12 3 2 21h20Z"/>',

  // the 3 photos in the hero: the big one first
  heroPhotos: [
    ENG_IMG + 'Test & Measurement _ RS/imgi_65_F1445337-02.jpg',
    ENG_IMG + 'Power Supplies & Transformers _ RS/imgi_43_F9098135-01.jpg',
    ENG_IMG + 'Contactors _ RS/imgi_105_Y2778410-01.jpg'
  ],
  products: [
    {
      id: 'eng-01',
      faculty: 'engineering',
      name: 'Digital multimeter',
      department: 'Electrical',
      price: 1850,
      stock: 24,
      rating: 4.8,
      reviews: 128,
      featured: true,
      photo: ENG_IMG + 'Test & Measurement _ RS/imgi_65_F1445337-02.jpg',
      description: 'Measures voltage, current and resistance. The one tool every circuits lab asks for.',
      specs: { 'DC voltage': 'Up to 1000 V', 'Current': 'Up to 10 A', 'Display': 'Backlit LCD' },
      usedIn: ['Electric Circuits 1', 'Electronics Lab']
    },
    {
      id: 'eng-02',
      faculty: 'engineering',
      name: 'Mini contactor',
      department: 'Electrical',
      price: 650,
      stock: 30,
      rating: 4.6,
      reviews: 54,
      featured: true,
      photo: ENG_IMG + 'Contactors _ RS/imgi_111_Y2778401-01.jpg',
      description: 'Small contactor for your first motor-control circuits in the lab.',
      specs: { 'Poles': '3', 'Coil voltage': '24 V DC', 'Current': '9 A' },
      usedIn: ['Electrical Machines Lab']
    },
    {
      id: 'eng-03',
      faculty: 'engineering',
      name: '3-pole contactor',
      department: 'Electrical',
      price: 950,
      stock: 18,
      rating: 4.5,
      reviews: 31,
      featured: true,
      photo: ENG_IMG + 'Contactors _ RS/imgi_105_Y2778410-01.jpg',
      description: 'Switches motors and heavy loads on and off. Used in every control panel project.',
      specs: { 'Poles': '3', 'Coil voltage': '230 V AC', 'Current': '10 A' },
      usedIn: ['Electrical Machines', 'Control Systems']
    },
    {
      id: 'eng-04',
      faculty: 'engineering',
      name: 'Universal power adapter',
      department: 'Architecture',
      price: 420,
      stock: 4,
      rating: 4.3,
      reviews: 22,
      featured: true,
      photo: ENG_IMG + 'Power Supplies & Transformers _ RS/imgi_43_F9098135-01.jpg',
      description: 'Plug-in 12 V adapter with swap heads. Powers the lights in your studio models.',
      specs: { 'Output': '12 V DC, 1.5 A', 'Plugs': 'EU, UK, US, AU' },
      usedIn: ['Architectural Models', 'Studio']
    },
    {
      id: 'eng-05',
      faculty: 'engineering',
      name: 'Circular panel connector',
      department: 'Mechanical',
      price: 260,
      stock: 40,
      rating: 4.4,
      reviews: 15,
      featured: false,
      photo: ENG_IMG + 'Industrial Circular Connectors _ RS/imgi_80_EXA_dff3f4.jpg',
      description: 'Metal panel socket for sensor and machine cables.',
      specs: { 'Pins': '8', 'Body': 'Nickel-plated brass' },
      usedIn: ['Mechatronics']
    },
    {
      id: 'eng-06',
      faculty: 'engineering',
      name: 'M12 sensor cable',
      department: 'Mechanical',
      price: 310,
      stock: 35,
      rating: 4.2,
      reviews: 9,
      featured: false,
      photo: ENG_IMG + 'Industrial Circular Connectors _ RS/imgi_74_EXA_5bc187.jpg',
      description: 'Ready-made cable to connect industrial sensors to a PLC.',
      specs: { 'Connector': 'M12, 4 pins', 'Length': '2 m' },
      usedIn: ['Mechatronics', 'Automation']
    },
    {
      id: 'eng-07',
      faculty: 'engineering',
      name: 'DIN-rail contactor',
      department: 'Electrical',
      price: 1150,
      stock: 9,
      rating: 4.5,
      reviews: 12,
      featured: false,
      photo: ENG_IMG + 'Contactors _ RS/imgi_95_F2508857-01.jpg',
      description: 'Contactor that clips onto a DIN rail. For graduation-project panels.',
      specs: { 'Poles': '3', 'Mounting': 'DIN rail', 'Current': '25 A' },
      usedIn: ['Graduation Project']
    },
    {
      id: 'eng-08',
      faculty: 'engineering',
      name: 'DC power relay',
      department: 'Mechanical',
      price: 780,
      stock: 0,
      rating: 4.1,
      reviews: 6,
      featured: false,
      photo: ENG_IMG + 'Contactors _ RS/imgi_70_EXA_6ec2bc.jpg',
      description: 'Heavy-duty relay for battery and motor circuits.',
      specs: { 'Coil voltage': '12 V DC', 'Current': '100 A' },
      usedIn: ['Vehicle Systems']
    },
    {
      id: 'eng-09',
      faculty: 'engineering',
      name: 'Starter solenoid',
      department: 'Mechanical',
      price: 540,
      stock: 12,
      rating: 4.2,
      reviews: 8,
      featured: false,
      photo: ENG_IMG + 'Contactors _ RS/imgi_74_EXA_472d00.jpg',
      description: 'Solenoid switch used in engine starter circuits.',
      specs: { 'Voltage': '12 V DC', 'Current': '200 A' },
      usedIn: ['Internal Combustion Engines']
    },
    {
      id: 'eng-10',
      faculty: 'engineering',
      name: 'Circular cable plug',
      department: 'Electrical',
      price: 190,
      stock: 50,
      rating: 4.3,
      reviews: 17,
      featured: false,
      photo: ENG_IMG + 'Industrial Circular Connectors _ RS/imgi_82_EXA_511fcf.jpg',
      description: 'Metal plug you solder onto your own cables.',
      specs: { 'Pins': '5', 'Body': 'Metal' },
      usedIn: ['Electronics Lab']
    },
    {
      id: 'eng-11',
      faculty: 'engineering',
      name: 'Motor contactor 32 A',
      department: 'Electrical',
      price: 1600,
      stock: 3,
      rating: 4.4,
      reviews: 10,
      featured: false,
      photo: ENG_IMG + 'Contactors _ RS/imgi_101_F2508863-01.jpg',
      description: 'Bigger contactor for 3-phase motors up to 15 kW.',
      specs: { 'Poles': '3', 'Current': '32 A' },
      usedIn: ['Power Systems']
    },
    {
      id: 'eng-12',
      faculty: 'engineering',
      name: 'C batteries (pack of 2)',
      department: 'Civil',
      price: 90,
      stock: 80,
      rating: 4.6,
      reviews: 40,
      featured: false,
      photo: ENG_IMG + 'imgi_42_F8264432-03.jpg',
      description: 'Alkaline batteries for site tools like laser levels and torches.',
      specs: { 'Type': 'C alkaline', 'Pieces': '2' },
      usedIn: ['Surveying 1', 'Site Visits']
    }
  ]
};
