
// the photos are in asset/Faculty.product/ (an empty '' = no photo for this product yet)
const IMG = 'asset/Faculty.product/';

// prices in EGP: estimated values, change them to the real prices when they are known
const PRICE = {
  'aa-01': 450, 'aa-02': 1250, 'aa-03': 320, 'aa-04': 380,
  'aa-05': 280, 'aa-06': 110, 'aa-07': 520, 'aa-08': 210
};

const PHOTO = {
  'aa-01': IMG + "Applied Arts/Pro Arte Brushes _ Jackson's Art/imgi_31_bpawa.jpg", 'aa-02': IMG + "Applied Arts/Table Easels for Artists _ Tabletop Easels _ Jackson's Art/imgi_13_ect5.jpg",
  'aa-03': IMG + "Applied Arts/Pro Arte Brushes _ Jackson's Art/imgi_334_bpw11.jpg", 'aa-04': IMG + "Applied Arts/Baohong _ Baohong Paper _ Jackson's Art/imgi_12_pbbc2131cp.jpg",
  'aa-05': IMG + "Applied Arts/Baohong _ Baohong Paper _ Jackson's Art/imgi_19_pbsc914hp.jpg", 'aa-06': IMG + "Applied Arts/Pro Arte Brushes _ Jackson's Art/imgi_35_bp2320_add_1.jpg",
  'aa-07': IMG + "Applied Arts/Gels _ Gel Mediums _ Jackson's Art/imgi_18_p-liqshm.jpg", 'aa-08': IMG + "Applied Arts/Solvents _ Artist Solvents_ Turpentine, Odourless, Non-Toxic Thinner & More _ Jackson's Art/imgi_19_p-mlbos.jpg"
};

export const appliedArts = {
  id: 'applied-arts',
  name: 'Applied Arts',
  tagline: 'Create • Design • Inspire',
  description: 'Brushes, papers, mediums and studio tools for design projects.',
  departments: ['Graphic Design', 'Interior Design', 'Product Design', 'Textiles'],
  // Placeholder palette icon (same 24x24 stroke style as the other faculties) — swap for the team icon if different.
  icon: '<path d="M12 3a9 9 0 1 0 0 18c1.1 0 2-.9 2-2 0-.5-.2-1-.5-1.3-.3-.3-.5-.8-.5-1.2 0-1.1.9-2 2-2h2.4c2 0 3.6-1.6 3.6-3.6C21 6.5 17 3 12 3z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10.5" cy="7.5" r="1"/><circle cx="15" cy="7.5" r="1"/>',
  heroPhotos: [
    IMG + "Applied Arts/Pro Arte Brushes _ Jackson's Art/imgi_31_bpawa.jpg",
    IMG + "Applied Arts/Table Easels for Artists _ Tabletop Easels _ Jackson's Art/imgi_13_ect5.jpg",
    IMG + "Applied Arts/Baohong _ Baohong Paper _ Jackson's Art/imgi_12_pbbc2131cp.jpg"
  ],
  products: [
    {
      id: 'aa-01',
      faculty: 'applied-arts',
      name: 'Artist brush set',
      department: 'Graphic Design',
      year: 2,
      price: PRICE['aa-01'],
      stock: 24,
      rating: 4.8,
      reviews: 128,
      featured: true,
      photo: PHOTO['aa-01'],
      description: 'A mixed set of round and flat brushes for studio briefs, rendering and presentation boards.',
      specs: {
        'Pieces': '12 brushes',
        'Bristle': 'Synthetic',
        'Handle': 'Short wooden handle',
        'Suitable for': 'Watercolour, acrylic, gouache'
      },
      usedIn: ['Graphic Design Studio 2', 'Illustration']
    },
    {
      id: 'aa-02',
      faculty: 'applied-arts',
      name: 'Table easel',
      department: 'Graphic Design',
      year: 2,
      price: PRICE['aa-02'],
      stock: 12,
      rating: 0,
      reviews: 0,
      featured: true,
      photo: PHOTO['aa-02'],
      description: 'A foldable tabletop easel that holds boards and canvases at a comfortable angle for desk work.',
      specs: {
        'Material': 'Beech wood',
        'Folding': 'Yes, folds flat',
        'Adjustable angle': 'Yes',
        'Holds': 'Boards and canvases'
      },
      usedIn: ['Graphic Design Studio 2', 'Presentation Techniques']
    },
    {
      id: 'aa-03',
      faculty: 'applied-arts',
      name: 'Synthetic brush pack',
      department: 'Textiles',
      price: PRICE['aa-03'],
      stock: 40,
      rating: 0,
      reviews: 0,
      featured: true,
      photo: PHOTO['aa-03'],
      description: 'Hard-wearing synthetic brushes for fabric painting and surface design samples.',
      specs: {
        'Bristle': 'Synthetic',
        'Pack': 'Assorted sizes',
        'Suitable for': 'Fabric paint, dyes, acrylic'
      },
      usedIn: ['Surface Design', 'Textile Printing']
    },
    {
      id: 'aa-04',
      faculty: 'applied-arts',
      name: 'Watercolour paper block',
      department: 'Graphic Design',
      price: PRICE['aa-04'],
      stock: 4,
      rating: 0,
      reviews: 0,
      featured: true,
      photo: PHOTO['aa-04'],
      description: 'A glued-edge block of watercolour paper that stays flat while you paint and wash.',
      specs: {
        'Binding': 'Glued on four sides',
        'Surface': 'Cold pressed',
        'Use': 'Watercolour and wash'
      },
      usedIn: ['Illustration', 'Rendering Techniques']
    },
    {
      id: 'aa-05',
      faculty: 'applied-arts',
      name: 'Hardback sketch journal',
      department: 'Interior Design',
      price: PRICE['aa-05'],
      stock: 30,
      rating: 0,
      reviews: 0,
      featured: false,
      photo: PHOTO['aa-05'],
      description: 'A hardback journal for concept sketches, site notes and design development.',
      specs: {
        'Cover': 'Hardback',
        'Paper': 'Sketching paper',
        'Binding': 'Sewn'
      },
      usedIn: ['Interior Design Studio', 'Design Fundamentals']
    },
    {
      id: 'aa-06',
      faculty: 'applied-arts',
      name: 'Flat varnish brush',
      department: 'Product Design',
      price: PRICE['aa-06'],
      stock: 18,
      rating: 0,
      reviews: 0,
      featured: false,
      photo: PHOTO['aa-06'],
      description: 'A wide flat brush for applying varnish and sealer to models and prototypes.',
      specs: {
        'Shape': 'Flat',
        'Use': 'Varnish and sealer',
        'Handle': 'Wood'
      },
      usedIn: ['Product Design Studio', 'Model Making']
    },
    {
      id: 'aa-07',
      faculty: 'applied-arts',
      name: 'Painting medium set',
      department: 'Textiles',
      price: PRICE['aa-07'],
      stock: 15,
      rating: 0,
      reviews: 0,
      featured: false,
      photo: PHOTO['aa-07'],
      description: 'A set of painting mediums that change how paint flows, dries and finishes.',
      specs: {
        'Contents': 'Assorted mediums',
        'Use': 'Mixing with paint'
      },
      usedIn: ['Surface Design', 'Rendering Techniques']
    },
    {
      id: 'aa-08',
      faculty: 'applied-arts',
      name: 'Odourless solvent',
      department: 'Product Design',
      price: PRICE['aa-08'],
      stock: 0,
      rating: 0,
      reviews: 0,
      featured: false,
      photo: PHOTO['aa-08'],
      description: 'A low-odour solvent for thinning paint and cleaning brushes in shared studios.',
      specs: {
        'Type': 'Odourless solvent',
        'Use': 'Thinning and brush cleaning'
      },
      usedIn: ['Product Design Studio', 'Model Making']
    }
  ]
};