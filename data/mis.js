/*
 * MIS — faculty info + its products
 * Owner: Person 5
 *
 * 1. Faculty: name, tagline, description, departments, icon, picture (img/art/mis.svg)
 * 2. Products (8 or more): name, department, year, price, stock, rating, photo, description, specs, "Used in"
 * Photos go in img/products/mis/
 */

/*
 * MIS — faculty info + its products
 * Owner: Person 5
 *
 * Photos go in img/products/mis/
 * Sample data: names, prices, stock and ratings are placeholders.
 */

/*
 * MIS — faculty info + its products
 * Owner: Person 5
 *
 * Photos go in img/products/mis/
 * Sample data: names, prices, stock and ratings are placeholders.
 */

const misData = {
  "id": "mis",
  "name": "Management Information Systems",
  "tagline": "Where business meets technology",
  "description": "Books and tools for MIS students.",
  "departments": [
    "Information Systems",
    "Business"
  ],
  "icon": "💻",
  "picture": "img/art/mis.svg",
  "products": [
    {
      "id": "mis-01",
      "name": "Database Systems textbook",
      "department": "Information Systems",
      "price": 350,
      "stock": 12,
      "rating": 4.6,
      "photo": "img/products/mis/mis-01.jpg",
      "description": "Covers ER models, SQL and normalization.",
      "specs": {
        "Format": "Paperback"
      },
      "usedIn": "Database Systems"
    },
    {
      "id": "mis-02",
      "name": "Systems Analysis and Design book",
      "department": "Information Systems",
      "price": 320,
      "stock": 8,
      "rating": 4.4,
      "photo": "img/products/mis/mis-02.jpg",
      "description": "Analysis, UML diagrams and design steps.",
      "specs": {
        "Format": "Paperback"
      },
      "usedIn": "Systems Analysis"
    },
    {
      "id": "mis-03",
      "name": "Accounting Principles book",
      "department": "Business",
      "price": 280,
      "stock": 15,
      "rating": 4.3,
      "photo": "img/products/mis/mis-03.jpg",
      "description": "Basics of financial accounting.",
      "specs": {
        "Format": "Paperback"
      },
      "usedIn": "Accounting"
    },
    {
      "id": "mis-04",
      "name": "Financial calculator",
      "department": "Business",
      "price": 650,
      "stock": 6,
      "rating": 4.7,
      "photo": "img/products/mis/mis-04.jpg",
      "description": "Time value of money and cash flow functions.",
      "specs": {
        "Power": "Battery"
      },
      "usedIn": "Finance"
    },
    {
      "id": "mis-05",
      "name": "Flash drive 64GB",
      "department": "Information Systems",
      "price": 220,
      "stock": 30,
      "rating": 4.5,
      "photo": "img/products/mis/mis-05.jpg",
      "description": "Carry your projects and lab files.",
      "specs": {
        "Capacity": "64GB",
        "Port": "USB 3.0"
      },
      "usedIn": "Labs"
    },
    {
      "id": "mis-06",
      "name": "Wireless mouse",
      "department": "Information Systems",
      "price": 250,
      "stock": 20,
      "rating": 4.2,
      "photo": "img/products/mis/mis-06.jpg",
      "description": "Small mouse for lab work.",
      "specs": {
        "Connection": "2.4GHz"
      },
      "usedIn": "Labs"
    },
    {
      "id": "mis-07",
      "name": "Laptop stand",
      "department": "Business",
      "price": 400,
      "stock": 4,
      "rating": 4.1,
      "photo": "img/products/mis/mis-07.jpg",
      "description": "Adjustable stand for long study sessions.",
      "specs": {
        "Material": "Aluminium"
      },
      "usedIn": "Study"
    },
    {
      "id": "mis-08",
      "name": "Project notebook",
      "department": "Business",
      "price": 75,
      "stock": 0,
      "rating": 4.0,
      "photo": "img/products/mis/mis-08.jpg",
      "description": "For meeting notes and diagrams.",
      "specs": {
        "Pages": "160"
      },
      "usedIn": "Lectures"
    }
  ]
};