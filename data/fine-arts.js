
// the photos are in asset/Faculty.product/ (an empty '' = no photo for this product yet)
const IMG = 'asset/Faculty.product/';

// prices in EGP: estimated values, change them to the real prices when they are known
const PRICE = {
  'fa-01': 750, 'fa-02': 380, 'fa-03': 480, 'fa-04': 1650,
  'fa-05': 160, 'fa-06': 130, 'fa-07': 240, 'fa-08': 340
};

const PHOTO = {
  'fa-01': IMG + "Fine Arts/Drawing Paper, Pads, and Boards _ BLICK Art Materials/imgi_552_00325-2129-M-4ww.jpg", 'fa-02': '',
  'fa-03': IMG + "Fine Arts/Drawing Paper, Pads, and Boards _ BLICK Art Materials/imgi_521_01637-group-14-4ww.jpg", 'fa-04': IMG + "Fine Arts/Ceramics and Sculpture _ BLICK Art Materials/imgi_1_20508-7209-4-4ww.jpg",
  'fa-05': '', 'fa-06': IMG + "Applied Arts/Wooden Palettes _ Jackson's Art/imgi_19_a6636.jpg",
  'fa-07': IMG + "Fine Arts/Drawing Paper, Pads, and Boards _ BLICK Art Materials/imgi_450_11879-1055-M-4ww.jpg", 'fa-08': IMG + "Fine Arts/Drawing Paper, Pads, and Boards _ BLICK Art Materials/imgi_468_22945-group-4ww.jpg"
};

export const fineArts = {
  id: 'fine-arts',
  name: 'Fine Arts',
  tagline: 'Express your art',
  description: 'Colours, pencils, clay and surfaces for studio work.',
  departments: ['Painting', 'Sculpture', 'Printmaking', 'Ceramics'],
  // Placeholder brush icon (24x24 stroke style) — swap for the team icon if different.
  icon: '<path d="M18.4 2.6a2 2 0 0 1 2.8 2.8L11 15.6 8.4 13z"/><path d="M8 14c-2.2 0-4 1.8-4 4 0 1.7-1 2.5-2 3 3 .5 8 .2 8-4 0-1.1-.9-2-2-3z"/>',
  heroPhotos: [
    IMG + "Fine Arts/Drawing Paper, Pads, and Boards _ BLICK Art Materials/imgi_552_00325-2129-M-4ww.jpg",
    IMG + "Fine Arts/Drawing Paper, Pads, and Boards _ BLICK Art Materials/imgi_521_01637-group-14-4ww.jpg",
    IMG + "Fine Arts/Ceramics and Sculpture _ BLICK Art Materials/imgi_1_20508-7209-4-4ww.jpg"
  ],
  products: [
    {
      id: 'fa-01',
      faculty: 'fine-arts',
      name: 'Watercolour travel set',
      department: 'Painting',
      year: 2,
      price: PRICE['fa-01'],
      stock: 20,
      rating: 4.8,
      reviews: 128,
      featured: true,
      photo: PHOTO['fa-01'],
      description: 'A compact watercolour set with a folding lid palette, made for sketching on location.',
      specs: {
        'Pans': 'Assorted colours',
        'Palette': 'Folding lid palette',
        'Format': 'Pocket travel case'
      },
      usedIn: ['Painting Studio 2', 'Life Drawing']
    },
    {
      id: 'fa-02',
      faculty: 'fine-arts',
      name: 'Coloured pencil set',
      department: 'Painting',
      year: 2,
      price: PRICE['fa-02'],
      stock: 25,
      rating: 0,
      reviews: 0,
      featured: true,
      photo: PHOTO['fa-02'],
      description: 'A boxed set of coloured pencils for layered drawing, shading and colour studies.',
      specs: {
        'Type': 'Coloured pencils',
        'Pack': 'Boxed set',
        'Use': 'Layering and shading'
      },
      usedIn: ['Painting Studio 2', 'Colour Theory']
    },
    {
      id: 'fa-03',
      faculty: 'fine-arts',
      name: 'Studio acrylics',
      department: 'Painting',
      price: PRICE['fa-03'],
      stock: 30,
      rating: 0,
      reviews: 0,
      featured: true,
      photo: PHOTO['fa-03'],
      description: 'Studio-grade acrylic paints for canvas and board work.',
      specs: {
        'Type': 'Acrylic paint',
        'Grade': 'Studio',
        'Surface': 'Canvas, board, paper'
      },
      usedIn: ['Painting Studio', 'Colour Theory']
    },
    {
      id: 'fa-04',
      faculty: 'fine-arts',
      name: 'Premier pencils, 72',
      department: 'Painting',
      price: PRICE['fa-04'],
      stock: 3,
      rating: 0,
      reviews: 0,
      featured: true,
      photo: PHOTO['fa-04'],
      description: 'A 72-piece pencil collection covering a full range of drawing needs.',
      specs: {
        'Pieces': '72 pencils',
        'Use': 'Drawing and sketching'
      },
      usedIn: ['Drawing Studio', 'Life Drawing']
    },
    {
      id: 'fa-05',
      faculty: 'fine-arts',
      name: 'Modelling clay',
      department: 'Sculpture',
      price: PRICE['fa-05'],
      stock: 35,
      rating: 0,
      reviews: 0,
      featured: false,
      photo: PHOTO['fa-05'],
      description: 'Soft modelling clay for maquettes, studies and small sculptural work.',
      specs: {
        'Type': 'Modelling clay',
        'Use': 'Maquettes and studies'
      },
      usedIn: ['Sculpture Studio', 'Form and Structure']
    },
    {
      id: 'fa-06',
      faculty: 'fine-arts',
      name: 'Wooden palette',
      department: 'Painting',
      price: PRICE['fa-06'],
      stock: 16,
      rating: 0,
      reviews: 0,
      featured: false,
      photo: PHOTO['fa-06'],
      description: 'A smooth wooden palette for mixing oils and acrylics.',
      specs: {
        'Material': 'Wood',
        'Use': 'Mixing oils and acrylics'
      },
      usedIn: ['Painting Studio']
    },
    {
      id: 'fa-07',
      faculty: 'fine-arts',
      name: 'Black sketchbook',
      department: 'Printmaking',
      price: PRICE['fa-07'],
      stock: 28,
      rating: 0,
      reviews: 0,
      featured: false,
      photo: PHOTO['fa-07'],
      description: 'A black-paged sketchbook for ideas, plans and drawing studies.',
      specs: {
        'Paper': 'Black pages',
        'Use': 'Sketching and planning'
      },
      usedIn: ['Printmaking Studio', 'Drawing Studio']
    },
    {
      id: 'fa-08',
      faculty: 'fine-arts',
      name: 'Drawing boards',
      department: 'Printmaking',
      price: PRICE['fa-08'],
      stock: 0,
      rating: 0,
      reviews: 0,
      featured: false,
      photo: PHOTO['fa-08'],
      description: 'Lightweight drawing boards that support paper while you work.',
      specs: {
        'Use': 'Supporting drawing paper',
        'Portable': 'Yes'
      },
      usedIn: ['Drawing Studio', 'Life Drawing']
    }
  ]
};