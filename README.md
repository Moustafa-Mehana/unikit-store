# UniKit — Project structure

The folders and files of the project, ready for the team. JS and HTML files are **empty**: the first lines say what goes in the file and who owns it. CSS, pictures and docs are ready.

Built with HTML + CSS + JavaScript + Bootstrap 5.3.

---

## 1. Two rules (that's the whole structure)

1. **Every page has one JS file with the same name.**
   `cart.html` → `js/pages/cart.js`. Only that page uses it.
2. **Every person has one service file in `js/shared/`.**
   It holds the functions the other pages need (cart count, add to wishlist, rating…). Pages call services. A page never calls another page's file.

No file name is used twice.

---

## 2. Folders

```
unikit/
├── index.html            Home
├── login.html            Log in
├── signup.html           Sign up
├── wishlist.html         Wishlist
├── product.html          Product page
├── compare.html          Compare products
├── products.html         All products
├── faculty.html          One faculty page (?f=law, ?f=mis …)
├── cart.html             Cart
├── checkout.html         Checkout
├── orders.html           My orders
│
├── css/
│   ├── unikit-bootstrap.css    the theme (ready, don't edit)
│   └── unikit-custom.css       custom parts (ready, add only by the rules)
│
├── js/
│   ├── pages/            one file per page (same name as the page)
│   │   ├── index.js
│   │   ├── login.js
│   │   ├── signup.js
│   │   ├── wishlist.js
│   │   ├── product.js
│   │   ├── compare.js
│   │   ├── products.js
│   │   ├── faculty.js
│   │   ├── cart.js
│   │   ├── checkout.js
│   │   └── orders.js
│   │
│   └── shared/           used by many pages
│       ├── helpers.js           Person 1
│       ├── storage.js           Person 1
│       ├── header-footer.js     Person 1
│       ├── product-card.js      Person 1
│       ├── account-service.js   Person 2
│       ├── product-service.js   Person 3
│       ├── catalog-service.js   Person 4
│       └── cart-service.js      Person 5
│
├── data/                 one file per faculty (info + products)
│   ├── computer-science.js     Person 1
│   ├── engineering.js          Person 2
│   ├── pharmacy.js             Person 2
│   ├── applied-arts.js         Person 3
│   ├── fine-arts.js            Person 3
│   ├── law.js                  Person 4 (the example for everyone)
│   ├── mis.js                  Person 5
│   └── essentials.js           Person 1 (items for all faculties)
│
├── img/
│   ├── art/              faculty card drawings (ready)
│   └── products/<faculty>/
│
└── docs/
    ├── RULES.md          design rules
    ├── TEAM-PLAN.md      who does what + shared functions
    ├── MIGRATION.md      moving old code to the rules
    └── preview.html      every piece, open in a browser
```

---

## 3. Pages and their owners

| Page | Its JS | Owner |
|---|---|---|
| index.html | js/pages/index.js | Person 1 |
| login.html | js/pages/login.js | Person 2 |
| signup.html | js/pages/signup.js | Person 2 |
| wishlist.html | js/pages/wishlist.js | Person 2 |
| product.html | js/pages/product.js | Person 3 |
| compare.html | js/pages/compare.js | Person 3 |
| products.html | js/pages/products.js | Person 4 |
| faculty.html | js/pages/faculty.js | Person 4 |
| cart.html | js/pages/cart.js | Person 5 |
| checkout.html | js/pages/checkout.js | Person 5 |
| orders.html | js/pages/orders.js | Person 5 |

---

## 4. Shared files

| File | What's in it | Owner |
|---|---|---|
| helpers.js | Small tools: format price, read `?id=` from the URL, escape text | Person 1 |
| storage.js | Save / read from localStorage | Person 1 |
| header-footer.js | Draws the header and footer on every page | Person 1 |
| product-card.js | Draws one product card (used on many pages) | Person 1 |
| account-service.js | Log in / out, current user, wishlist | Person 2 |
| product-service.js | Rating, reviews, questions, compare list | Person 3 |
| catalog-service.js | Faculty list, search, filters | Person 4 |
| cart-service.js | Cart, cart count, orders | Person 5 |

The function names for each service are in `docs/TEAM-PLAN.md` section 4.

---

## 5. Script order on every page

Copy this at the bottom of every page, then change only the last line:

```html
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>

<script src="js/shared/helpers.js"></script>
<script src="js/shared/storage.js"></script>

<script src="data/computer-science.js"></script>
<script src="data/engineering.js"></script>
<script src="data/pharmacy.js"></script>
<script src="data/applied-arts.js"></script>
<script src="data/fine-arts.js"></script>
<script src="data/law.js"></script>
<script src="data/mis.js"></script>
<script src="data/essentials.js"></script>

<script src="js/shared/catalog-service.js"></script>
<script src="js/shared/account-service.js"></script>
<script src="js/shared/cart-service.js"></script>
<script src="js/shared/product-service.js"></script>
<script src="js/shared/product-card.js"></script>
<script src="js/shared/header-footer.js"></script>

<script src="js/pages/cart.js"></script>   <!-- this page's file -->
```

Why this order: each file only uses files above it.

Data files are `.js` (not `.json`) so pages work by double-click, without a server.

---

## 6. Start

1. Open `docs/RULES.md` (design) and `docs/TEAM-PLAN.md` (your part).
2. Work only in your files. Need something from another person? Call their service function, don't copy it.
3. Check CSS before every push: `npm install` once, then `npm run lint`.
