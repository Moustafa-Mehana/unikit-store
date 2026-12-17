/*
 * Pharmacy — faculty info + its products
 * Owner: Person 2
 *
 * Used by: faculty.html?f=pharmacy (and any page that needs these products)
 * Photos are in asset/Faculty.product/pharmacy/
 *
 * stock: a number. 0 = out of stock, 1 to 5 = low stock, more = in stock
 * featured: true = shows in "Featured products", false = "More for your studies"
 */

const PHR_IMG = 'asset/Faculty.product/pharmacy/';

export const pharmacy = {
  id: 'pharmacy',
  name: 'Pharmacy',
  tagline: 'Care today, healthier tomorrow',
  description: 'Glassware, pipettes and protective wear for practical sessions.',
  departments: ['Clinical Pharmacy', 'Pharmaceutics', 'Pharmacology', 'Pharmacognosy'],

  // the icon next to the name (the inside of an <svg>)
  icon: '<rect x="3" y="8" width="18" height="8" rx="4" transform="rotate(-45 12 12)"/>',

  // the 3 photos in the hero: the big one first
  heroPhotos: [
    PHR_IMG + 'Bottles, Jars and Jugs _ Fisher Scientific/imgi_14_20-1890913-3653948-FAM-00.jpg-250.jpg',
    PHR_IMG + 'Pipette Products _ Fisher Scientific/imgi_19_f144069.jpg-250.jpg',
    PHR_IMG + 'Personal Protective Equipment _ Fisher Scientific/imgi_25_LabCoat_White_19181563_P1_Silo.tif-250.jpg'
  ],
  products: [
    {
      id: 'phr-01',
      faculty: 'pharmacy',
      name: 'Lab bottle set',
      department: 'Pharmaceutics',
      price: 650,
      stock: 30,
      rating: 4.8,
      reviews: 128,
      featured: true,
      photo: PHR_IMG + 'Bottles, Jars and Jugs _ Fisher Scientific/imgi_14_20-1890913-3653948-FAM-00.jpg-250.jpg',
      description: 'Glass media bottles with blue screw caps, from 100 ml to 1 L.',
      specs: { 'Sizes': '100, 250, 500, 1000 ml', 'Material': 'Borosilicate glass' },
      usedIn: ['Pharmaceutics 1', 'Physical Pharmacy']
    },
    {
      id: 'phr-02',
      faculty: 'pharmacy',
      name: 'Single-channel pipette',
      department: 'Pharmacology',
      price: 2300,
      stock: 15,
      rating: 4.7,
      reviews: 46,
      featured: true,
      photo: PHR_IMG + 'Pipette Products _ Fisher Scientific/imgi_20_F144055M_MAIN_Pipetman-G-Single-Channel-Pipette-P10G.jpg-250.jpg',
      description: 'Adjustable micropipette for measuring small volumes exactly.',
      specs: { 'Volume': '1–10 µl', 'Channels': '1' },
      usedIn: ['Pharmacology Lab', 'Biochemistry']
    },
    {
      id: 'phr-03',
      faculty: 'pharmacy',
      name: 'Lab coat',
      department: 'Clinical Pharmacy',
      price: 350,
      stock: 70,
      rating: 4.6,
      reviews: 95,
      featured: true,
      photo: PHR_IMG + 'Personal Protective Equipment _ Fisher Scientific/imgi_25_LabCoat_White_19181563_P1_Silo.tif-250.jpg',
      description: 'White cotton lab coat. You need it from your first practical session.',
      specs: { 'Sizes': 'S – XXL', 'Material': 'Cotton blend' },
      usedIn: ['All practical sessions']
    },
    {
      id: 'phr-04',
      faculty: 'pharmacy',
      name: 'Nitrile gloves',
      department: 'Clinical Pharmacy',
      price: 240,
      stock: 5,
      rating: 4.5,
      reviews: 60,
      featured: true,
      photo: PHR_IMG + 'Personal Protective Equipment _ Fisher Scientific/imgi_21_55081_S01_EN.jpg-250.jpg',
      description: 'Box of powder-free nitrile gloves.',
      specs: { 'Pieces': '100', 'Sizes': 'S, M, L' },
      usedIn: ['All practical sessions']
    },
    {
      id: 'phr-05',
      faculty: 'pharmacy',
      name: 'Safety goggles',
      department: 'Pharmaceutics',
      price: 160,
      stock: 50,
      rating: 4.4,
      reviews: 33,
      featured: false,
      photo: PHR_IMG + 'Personal Protective Equipment _ Fisher Scientific/imgi_26_22-4034699-2920777-FAM.jpg-250.jpg',
      description: 'Light safety glasses that protect your eyes in the lab.',
      specs: { 'Lens': 'Anti-scratch', 'Colors': 'Clear, smoke' },
      usedIn: ['Pharmaceutical Chemistry Lab']
    },
    {
      id: 'phr-06',
      faculty: 'pharmacy',
      name: 'Pipette tip box',
      department: 'Pharmacology',
      price: 190,
      stock: 40,
      rating: 4.3,
      reviews: 18,
      featured: false,
      photo: PHR_IMG + 'Pipette Products _ Fisher Scientific/imgi_28_HPT-Softfit-L-Hinged-Rack.jpg-250.jpg',
      description: 'Rack of 96 tips that fit most micropipettes.',
      specs: { 'Tips': '96', 'Volume': 'Up to 200 µl' },
      usedIn: ['Pharmacology Lab']
    },
    {
      id: 'phr-07',
      faculty: 'pharmacy',
      name: 'Wash bottle',
      department: 'Pharmaceutics',
      price: 85,
      stock: 90,
      rating: 4.5,
      reviews: 27,
      featured: false,
      photo: PHR_IMG + 'Bottles, Jars and Jugs _ Fisher Scientific/imgi_28_20-1645676-FB0340923G-STD-00.jpg-250.jpg',
      description: 'Squeeze bottle for distilled water and rinsing glassware.',
      specs: { 'Volume': '500 ml', 'Material': 'Polyethylene' },
      usedIn: ['Analytical Chemistry Lab']
    },
    {
      id: 'phr-08',
      faculty: 'pharmacy',
      name: 'Pipette stand',
      department: 'Pharmacology',
      price: 420,
      stock: 0,
      rating: 4.2,
      reviews: 8,
      featured: false,
      photo: PHR_IMG + 'Pipette Products _ Fisher Scientific/imgi_26_F214462_p.eps-250.jpg',
      description: 'Holds up to 4 pipettes upright on your bench.',
      specs: { 'Holds': '4 pipettes' },
      usedIn: ['Pharmacology Lab']
    },
    {
      id: 'phr-09',
      faculty: 'pharmacy',
      name: 'Amber glass bottles',
      department: 'Pharmacognosy',
      price: 280,
      stock: 25,
      rating: 4.4,
      reviews: 14,
      featured: false,
      photo: PHR_IMG + 'Bottles, Jars and Jugs _ Fisher Scientific/imgi_16_Fisherbrand Amber Wide Mouth Packer Glass Bottles with White Polypropylene Caps.jpg-250.jpg',
      description: 'Brown glass keeps light away from plant extracts and samples.',
      specs: { 'Pieces': '6', 'Volume': '60–250 ml' },
      usedIn: ['Pharmacognosy Lab']
    },
    {
      id: 'phr-10',
      faculty: 'pharmacy',
      name: 'Phosphate buffered saline',
      department: 'Pharmacology',
      price: 540,
      stock: 2,
      rating: 4.3,
      reviews: 7,
      featured: false,
      photo: PHR_IMG + 'Cell Culture Media, Supplements, and Reagents _ Fisher Scientific/imgi_16_HyClone Dulbeccos Phosphate Buffered Saline Liquid _53507-m22Jan21.jpg-250.jpg',
      description: 'Ready-to-use PBS solution for cell and tissue work.',
      specs: { 'Volume': '500 ml', 'Form': 'Liquid' },
      usedIn: ['Pharmacology Lab', 'Microbiology']
    },
    {
      id: 'phr-11',
      faculty: 'pharmacy',
      name: 'Trypsin powder',
      department: 'Pharmacognosy',
      price: 870,
      stock: 10,
      rating: 4.1,
      reviews: 5,
      featured: false,
      photo: PHR_IMG + 'Cell Culture Media, Supplements, and Reagents _ Fisher Scientific/imgi_29_27250018_Trypsin_powder_W copy.jpg-250.jpg',
      description: 'Enzyme powder for cell culture experiments.',
      specs: { 'Weight': '100 g', 'Form': 'Powder' },
      usedIn: ['Biotechnology']
    },
    {
      id: 'phr-12',
      faculty: 'pharmacy',
      name: 'Shoe covers (pack of 100)',
      department: 'Clinical Pharmacy',
      price: 150,
      stock: 55,
      rating: 4.2,
      reviews: 12,
      featured: false,
      photo: PHR_IMG + 'Personal Protective Equipment _ Fisher Scientific/imgi_28_12-896-0022_Photo_Anti-Skid shoe cover.jpg-250.jpg',
      description: 'Anti-slip covers for hospital and clean-room training.',
      specs: { 'Pieces': '100', 'Size': 'One size' },
      usedIn: ['Hospital Training']
    }
  ]
};
