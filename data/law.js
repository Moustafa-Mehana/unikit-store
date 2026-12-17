/*
 * Law — faculty info + its products
 * Owner: Person 4
 * stock: رقم. 0 = out of stock، من 1 لـ 5 = low، أكتر = in stock
 * featured: true = يظهر في "Featured products"، false = في "More for your studies"
 */

const LAW_IMG = 'asset/Faculty.product/law/';

const law = {
  id: 'law',
  name: 'Law',
  tagline: 'Read • Argue • Defend',
  description: 'Study guides and case books for each year of your degree.',
  departments: ['Public Law', 'Private Law', 'International Law', 'Criminal Law'],

  // جوه الـ <svg> بتاع الأيقونة
  icon: '<path d="M12 3v18M7 21h10M3 7h18M6 7l-3 7a3 3 0 0 0 6 0ZM18 7l-3 7a3 3 0 0 0 6 0Z"/>',

  // 3 صور للـ hero (الكبيرة الأول)
  heroPhotos: [
    LAW_IMG + 'West Academic - Shop Law Books/اسم-صورة-1.jpg',
    LAW_IMG + 'West Academic - Shop Law Books/اسم-صورة-2.jpg',
    LAW_IMG + 'West Academic - Shop Law Books/اسم-صورة-3.jpg'
  ],

  products: [
    {
      id: 'law-01',                 // مميز ومش متكرر
      faculty: 'law',
      name: 'Evidence casebook',
      department: 'Criminal Law',   // لازم يطابق واحدة من departments بالظبط
      price: 380,
      stock: 24,
      rating: 4.8,
      reviews: 128,
      featured: true,
      photo: LAW_IMG + 'West Academic - Search Results/اسم-الصورة.jpg',
      description: 'Case-based guide to the law of evidence.',
      specs: { 'Format': 'Paperback', 'Pages': '540', 'Language': 'English' },
      usedIn: ['Law of Evidence']
    }
    // كمّل بنفس الشكل: 8 منتجات على الأقل، موزعين على الـ 4 departments
  ]
};