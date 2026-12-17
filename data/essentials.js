/*
 * Everyday essentials (all faculties): backpack, notebooks, pens…
 * Owner: Person 1
 *
 * Used by: index.html ("Everyday essentials")
 * Photos are in asset/Faculty.product/HOME Page/
 * Same product format as the faculty files (stock: 0 out · 1–5 low · more in stock)
 */

const ESS_IMG = 'asset/Faculty.product/HOME Page/';

export const essentials = {
  id: 'essentials',
  name: 'Everyday essentials',
  products: [
    {
      id: 'ess-01',
      faculty: 'essentials',
      name: 'Laptop backpack',
      department: 'All faculties',
      price: 650,
      stock: 18,
      rating: 4.4,
      reviews: 52,
      photo: ESS_IMG + 'bag - Google Search/imgi_179_25940NavyBlue01.webp',
      description: 'Padded backpack that fits a 16-inch laptop and your books.'
    },
    {
      id: 'ess-02',
      faculty: 'essentials',
      name: 'A4 spiral notebooks (pack)',
      department: 'All faculties',
      price: 180,
      stock: 40,
      rating: 4.3,
      reviews: 29,
      photo: ESS_IMG + 'notebooks - Google Search/imgi_238_Stacked_Notes_Books_12_Colours_2025_Lifestyle_Web_Betsy_Benn_2398bbb8-e3d6-4d8e-b29e-bb2479df2f56.jpg',
      description: 'Pack of colored notebooks — one for every course.'
    },
    {
      id: 'ess-03',
      faculty: 'essentials',
      name: 'Felt-tip pen set',
      department: 'All faculties',
      price: 95,
      stock: 4,
      rating: 4.5,
      reviews: 33,
      photo: ESS_IMG + 'pen - Google Search/imgi_193_mala-felt-tip-pen-mixed-colours__1464899_pe994842_s5.jpg',
      description: 'Mixed colors for notes, mind maps and diagrams.'
    },
    {
      id: 'ess-04',
      faculty: 'essentials',
      name: 'Ballpoint pens (10)',
      department: 'All faculties',
      price: 25,
      stock: 60,
      rating: 4.6,
      reviews: 41,
      photo: ESS_IMG + 'pen - Google Search/imgi_197_0_1_1f531c04-a9e1-4bfe-9d21-19fedb7e09ab.jpg',
      description: 'Smooth blue ballpoint pens for lectures and exams.'
    }
  ]
};
