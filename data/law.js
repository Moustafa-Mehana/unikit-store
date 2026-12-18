/*
 * Law — faculty info + its products
 * Owner: Person 4
 *
 * Used by: faculty.html?f=law, products.html?f=law (and any page that needs these products)
 * Photos are in asset/Faculty.product/law/ (the book covers)
 *
 * stock: a number. 0 = out of stock, 1 to 5 = low stock, more = in stock
 * featured: true = shows in "Featured products", false = "More for your studies"
 * price, stock, rating and reviews are SAMPLE values: replace them with the real ones.
 */

const LAW_SHOP = 'asset/Faculty.product/law/West Academic - Shop Law Books/';
const LAW_SEARCH = 'asset/Faculty.product/law/West Academic - Search Results/';
const LAW_PRO = 'asset/Faculty.product/law/Legal Professionals/';

export const law = {
  id: 'law',
  name: 'Law',
  tagline: 'Read • Argue • Defend',
  description: 'Study guides and case books for each year of your degree.',
  departments: ['Public Law', 'Private Law', 'Criminal Law', 'International Law'],

  // the icon next to the name (the inside of an <svg>)
  icon: '<path d="M12 3v18M7 21h10M3 7h18M6 7l-3 7a3 3 0 0 0 6 0ZM18 7l-3 7a3 3 0 0 0 6 0Z"/>',

  // the 3 photos in the hero: the big one first
  heroPhotos: [
    LAW_SHOP + 'imgi_18_9798887869308_1782759423960.jpg',
    LAW_SHOP + 'imgi_19_9798887864273_1788872994156.jpg',
    LAW_SHOP + 'imgi_21_9781634590280_1.jpg'
  ],

  products: [
    // ---------- Featured ----------
    {
      id: 'law-01',
      faculty: 'law',
      name: 'Evidence (Black Letter Outlines)',
      department: 'Criminal Law',
      price: 380,
      stock: 24,
      rating: 4.8,
      reviews: 128,
      featured: true,
      photo: LAW_SHOP + 'imgi_18_9798887869308_1782759423960.jpg',
      description: 'A short outline of the law of evidence, rule by rule, for revision before exams.',
      specs: { 'Publisher': 'West Academic', 'Series': 'Black Letter Outlines', 'Edition': '6th' },
      usedIn: ['Law of Evidence']
    },
    {
      id: 'law-02',
      faculty: 'law',
      name: 'Torts in a Nutshell',
      department: 'Private Law',
      price: 260,
      stock: 18,
      rating: 4.6,
      reviews: 94,
      featured: true,
      photo: LAW_SHOP + 'imgi_19_9798887864273_1788872994156.jpg',
      description: 'The main tort rules in a clear, short summary.',
      specs: { 'Publisher': 'West Academic', 'Series': 'Nutshell', 'Edition': '8th' },
      usedIn: ['Law of Torts']
    },
    {
      id: 'law-03',
      faculty: 'law',
      name: 'Contracts Exam Pro',
      department: 'Private Law',
      price: 220,
      stock: 31,
      rating: 4.5,
      reviews: 71,
      featured: true,
      photo: LAW_SHOP + 'imgi_21_9781634590280_1.jpg',
      description: 'Multiple-choice practice questions with analysis for contract law exams.',
      specs: { 'Author': 'Robert D. Brain', 'Publisher': 'West Academic', 'Series': 'Exam Pro' },
      usedIn: ['Law of Contracts']
    },
    {
      id: 'law-04',
      faculty: 'law',
      name: 'Acing Criminal Law',
      department: 'Criminal Law',
      price: 310,
      stock: 4,
      rating: 4.7,
      reviews: 102,
      featured: true,
      photo: LAW_SHOP + 'imgi_16_9798317712853_1791464901124.jpg',
      description: 'A checklist approach to criminal law: offences, defences and how to answer exam questions.',
      specs: { 'Author': 'John M. Burkoff', 'Publisher': 'West Academic', 'Edition': '6th' },
      usedIn: ['Criminal Law']
    },

    // ---------- More for your studies ----------
    {
      id: 'law-05',
      faculty: 'law',
      name: 'Constitutional Law',
      department: 'Public Law',
      price: 340,
      stock: 40,
      rating: 4.7,
      reviews: 88,
      featured: false,
      photo: LAW_SEARCH + 'imgi_29_9798317713676_1794504277254.jpg',
      description: 'Textbook on constitutional principles and the powers of the state.',
      specs: { 'Authors': 'Gregory E. Maggs, Peter J. Smith', 'Publisher': 'West Academic' },
      usedIn: ['Constitutional Law']
    },
    {
      id: 'law-06',
      faculty: 'law',
      name: 'A Short & Happy Guide to Property',
      department: 'Private Law',
      price: 290,
      stock: 15,
      rating: 4.4,
      reviews: 57,
      featured: false,
      photo: LAW_SHOP + 'imgi_20_9781684673643_1.jpg',
      description: 'An easy guide to property law that is simple to remember.',
      specs: { 'Author': 'Paula A. Franzese', 'Publisher': 'West Academic', 'Edition': '3rd' },
      usedIn: ['Property Law']
    },
    {
      id: 'law-07',
      faculty: 'law',
      name: 'Human Rights Law',
      department: 'International Law',
      price: 520,
      stock: 12,
      rating: 4.7,
      reviews: 63,
      featured: false,
      photo: LAW_SEARCH + 'imgi_17_9798317714291_1792347859731.jpg',
      description: 'Human rights law: its sources, institutions and practice.',
      specs: { 'Publisher': 'West Academic', 'Series': 'University Casebook Series' },
      usedIn: ['Public International Law']
    },
    {
      id: 'law-08',
      faculty: 'law',
      name: 'Criminal Procedure and the Constitution',
      department: 'Criminal Law',
      price: 330,
      stock: 20,
      rating: 4.5,
      reviews: 52,
      featured: false,
      photo: LAW_SEARCH + 'imgi_43_9798317712846_1785857518434.jpg',
      description: 'Leading cases and notes on how the constitution shapes criminal procedure.',
      specs: { 'Publisher': 'West Academic', 'Format': 'Casebook' },
      usedIn: ['Criminal Procedure']
    },
    {
      id: 'law-09',
      faculty: 'law',
      name: 'Federal Courts: Cases, Comments and Questions',
      department: 'Public Law',
      price: 240,
      stock: 9,
      rating: 4.5,
      reviews: 77,
      featured: false,
      photo: LAW_SEARCH + 'imgi_44_9798317712839_1785268532839.jpg',
      description: '2026 supplement to the casebook on the courts and their powers.',
      specs: { 'Publisher': 'West Academic', 'Series': 'American Casebook Series', 'Edition': '2026 Supplement' },
      usedIn: ['Public Law']
    },
    {
      id: 'law-10',
      faculty: 'law',
      name: 'Statutory Interpretation',
      department: 'Public Law',
      price: 190,
      stock: 5,
      rating: 4.4,
      reviews: 38,
      featured: false,
      photo: LAW_SEARCH + 'imgi_15_9798317714505_1792761822780.jpg',
      description: 'A practical course in how courts read and apply statutes.',
      specs: { 'Publisher': 'West Academic', 'Format': 'Practical lawyering course' },
      usedIn: ['Legal Methods']
    },
    {
      id: 'law-11',
      faculty: 'law',
      name: 'Legal Drafting in a Nutshell',
      department: 'Private Law',
      price: 205,
      stock: 22,
      rating: 4.6,
      reviews: 61,
      featured: false,
      photo: LAW_PRO + 'imgi_11_media.jpg',
      description: 'How to write contracts, memos and other legal documents clearly.',
      specs: { 'Publisher': 'West Academic', 'Series': 'Nutshell' },
      usedIn: ['Legal Writing']
    },
    {
      id: 'law-12',
      faculty: 'law',
      name: 'A Short & Happy Guide to Civil Procedure',
      department: 'Private Law',
      price: 215,
      stock: 17,
      rating: 4.5,
      reviews: 44,
      featured: false,
      photo: LAW_SEARCH + 'imgi_39_9798317712495_1792522784696.jpg',
      description: 'The steps of a civil case, explained in a simple way.',
      specs: { 'Author': 'Richard D. Freer', 'Publisher': 'West Academic', 'Edition': '4th' },
      usedIn: ['Civil Procedure']
    },
    {
      id: 'law-13',
      faculty: 'law',
      name: 'Immigration Law and Procedure in a Nutshell',
      department: 'International Law',
      price: 235,
      stock: 14,
      rating: 4.3,
      reviews: 33,
      featured: false,
      photo: LAW_PRO + 'imgi_12_media.jpg',
      description: 'Short summary of immigration law and how its procedures work.',
      specs: { 'Publisher': 'West Academic', 'Series': 'Nutshell' },
      usedIn: ['International Law']
    },
    {
      id: 'law-14',
      faculty: 'law',
      name: 'Principles of Copyright Law',
      department: 'Private Law',
      price: 410,
      stock: 11,
      rating: 4.6,
      reviews: 41,
      featured: false,
      photo: LAW_PRO + 'imgi_14_media.jpg',
      description: 'A concise hornbook on the principles of copyright law.',
      specs: { 'Publisher': 'West Academic', 'Series': 'Concise Hornbook' },
      usedIn: ['Intellectual Property']
    },
    {
      id: 'law-15',
      faculty: 'law',
      name: 'McCormick on Evidence',
      department: 'Criminal Law',
      price: 690,
      stock: 3,
      rating: 4.8,
      reviews: 36,
      featured: false,
      photo: LAW_PRO + 'imgi_17_media.jpg',
      description: 'The full reference on the law of evidence, for deeper study.',
      specs: { 'Publisher': 'West Academic', 'Series': 'Hornbook Series', 'Edition': '7th' },
      usedIn: ['Law of Evidence']
    },
    {
      id: 'law-16',
      faculty: 'law',
      name: 'Criminal Procedure (Pocket Part)',
      department: 'Criminal Law',
      price: 175,
      stock: 0,
      rating: 4.2,
      reviews: 19,
      featured: false,
      photo: LAW_SEARCH + 'imgi_42_9798317712877_1788291227861.jpg',
      description: '2026 pocket part with the latest updates to the criminal procedure treatise.',
      specs: { 'Publisher': 'West Academic', 'Edition': '2026 Pocket Part' },
      usedIn: ['Criminal Procedure']
    },
    {
      id: 'law-17',
      faculty: 'law',
      name: 'Principles of Natural Resources Law',
      department: 'Public Law',
      price: 445,
      stock: 8,
      rating: 4.5,
      reviews: 27,
      featured: false,
      photo: LAW_PRO + 'imgi_16_media.jpg',
      description: 'A concise hornbook on the law of land, water and natural resources.',
      specs: { 'Publisher': 'West Academic', 'Series': 'Concise Hornbook' },
      usedIn: ['Public Law']
    },
    {
      id: 'law-18',
      faculty: 'law',
      name: 'Selected Intellectual Property and Unfair Competition',
      department: 'International Law',
      price: 380,
      stock: 10,
      rating: 4.3,
      reviews: 22,
      featured: false,
      photo: LAW_PRO + 'imgi_21_media.jpg',
      description: 'Statutes, regulations and treaties on intellectual property and unfair competition.',
      specs: { 'Author': 'Roger E. Schechter', 'Publisher': 'West Academic' },
      usedIn: ['Intellectual Property']
    }
  ]
};