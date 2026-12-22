const recipes = [
  {
    id: 1,
    name: "Chicken Biryani",
    category: "Dinner",
    type: "Non-Veg",
    time: 45,
   image: "https://upload.wikimedia.org/wikipedia/commons/a/af/ChickenBiryani.jpg",
    ingredients: [
      "Chicken",
      "Rice",
      "Onion",
      "Tomato",
      "Spices"
    ],
    veg: false
  },
  {
    id: 2,
    name: "Veg Fried Rice",
    category: "Lunch",
    type: "Veg",
    time: 20,
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=500",
    ingredients: [
      "Rice",
      "Carrot",
      "Beans",
      "Capsicum",
      "Soy Sauce"
    ],
    veg: true
  },
  {
    id: 3,
    name: "Pizza",
    category: "Dinner",
    type: "Veg",
    time: 30,
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500",
    ingredients: [
      "Flour",
      "Cheese",
      "Tomato",
      "Onion",
      "Olives"
    ],
    veg: true
  },
  {
    id: 4,
    name: "Chicken Curry",
    category: "Lunch",
    type: "Non-Veg",
    time: 40,
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500",
    ingredients: [
      "Chicken",
      "Onion",
      "Tomato",
      "Ginger",
      "Spices"
    ],
    veg: false
  },
  {
    id: 5,
    name: "Pasta",
    category: "Dinner",
    type: "Veg",
    time: 25,
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=500",
    ingredients: [
      "Pasta",
      "Tomato",
      "Cheese",
      "Garlic",
      "Basil"
    ],
    veg: true
  },
  {
    id: 6,
    name: "Dosa",
    category: "Breakfast",
    type: "Veg",
    time: 15,
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=500",
    ingredients: [
      "Rice",
      "Urad Dal",
      "Salt",
      "Oil"
    ],
    veg: true
  },

  {
  id: 7,
  name: "Chocolate Cake",
  category: "Dessert",
  type: "Veg",
  time: 35,
  image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500",
  ingredients: [
    "Flour",
    "Sugar",
    "Cocoa Powder",
    "Milk",
    "Butter"
  ],
  veg: true
},
];

export default recipes;