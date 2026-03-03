const foods = [
    // --- Rices ---
    {
        foodCode: "RC1",
        name: "Rice and Curry",
        price: { small: 500, medium: 650, large: 850 },
        image: "http://localhost:5173/rice2.png",
        category: "Rices",
        description: "A warm, comforting bowl of silky noodles infused with the delicate essence of real seafood for a taste of the coast at home.",
        isAvailable: true
    },
    {
        foodCode: "RC2",
        name: "Mixed Fried Rice",
        price: { small: 900, medium: 1200, large: 1500 },
        image: "http://localhost:5173/mixfriedrice.png",
        category: "Rices",
        description: "A vibrant medley of fluffy rice, colorful veggies, and savory seasonings, delivering a satisfying and flavorful meal in every bite.",
        isAvailable: true
    },
    {
        foodCode: "RC3",
        name: "Chicken Biriyani",
        price: { small: 800, medium: 1000, large: 1300 },
        image: "http://localhost:5173/biriyani.png",
        category: "Rices",
        description: "A vibrant medley of fluffy rice, colorful veggies, and savory seasonings, delivering a satisfying and flavorful meal in every bite.",
        isAvailable: true
    },

    // --- Salads ---
    {
        foodCode: "SLD1",
        name: "Zesty Chicken Bowl",
        price: { small: 750, medium: 950, large: 1250 },
        image: "http://localhost:5173/chickenBwl.png",
        category: "Salads",
        description: "Fresh, fast, and flavorful. Tender grilled chicken and creamy avocado meet a crisp medley of seasonal greens and veggies. Topped with a zingy herb vinaigrette.",
        isAvailable: true
    },
    {
        foodCode: "SLD2",
        name: "Atlantic Salmon Garden Salad",
        price: { small: 850, medium: 1050, large: 1350 },
        image: "http://localhost:5173/img4.png",
        category: "Salads",
        description: "Premium pan-seared salmon served over a bed of baby spinach, cherry tomatoes, and balsamic glaze for a light yet filling meal that satisfies.",
        isAvailable: true
    },
    {
        foodCode: "SLD3",
        name: "Caesar Salad",
        price: { small: 850, medium: 1050, large: 1350 },
        image: "http://localhost:5173/salad2.png",
        category: "Salads",
        description: "A classic favorite with crisp romaine lettuce, creamy Caesar dressing, and crunchy croutons for a satisfying and delicious meal.",
        isAvailable: false
    },

    // --- Noodles ---
    {
        foodCode: "NDL1",
        name: "SeaFood Noodles",
        price: { small: 850, medium: 1050, large: 1350 },
        image: "http://localhost:5173/seafoodnoodle.png",
        category: "Noodles",
        description: "Premium pan-seared salmon served over a bed of baby spinach, cherry tomatoes, and balsamic glaze for a light yet filling meal that satisfies.",
        isAvailable: true
    },
    {
        foodCode: "NDL2",
        name: "Vegetable Noodles",
        price: { small: 750, medium: 950, large: 1250 },
        image: "http://localhost:5173/noodle2.png",
        category: "Noodles",
        description: "A vibrant medley of fresh vegetables and noodles in a savory sauce, delivering a satisfying and healthy meal in every bite.",
        isAvailable: true
    },
    {
        foodCode: "NDL3",
        name: "Beef Noodles",
        price: { small: 950, medium: 1150, large: 1450 },
        image: "http://localhost:5173/noodle3.png",
        category: "Noodles",
        description: "Rich and hearty beef noodles with tender chunks of beef, aromatic spices, and a savory broth for a satisfying meal.",
        isAvailable: false
    }
];

module.exports = foods;