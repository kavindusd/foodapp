export const foodItems = {
    Rices: [
        {id: 1, name: "Rice and Curry", price: {small: "500", medium: "650", large: "850"}
        , image: "/rice2.png", desc: 'A warm, comforting bowl of silky noodles infused with the delicate essence of real seafood for a taste of the coast at home.'},
        {id: 2, name: "Mixed Fried Rice", price: {small: "900", medium: "1200", large: "1500"},
         image: "/mixfriedrice.png", desc: 'A vibrant medley of fluffy rice, colorful veggies, and savory seasonings, delivering a satisfying and flavorful meal in every bite.'},
         {id: 3, name: "Chicken Biriyani", price: {small: "800", medium: "1000", large: "1300"},
         image: "/biriyani.png", desc: 'A vibrant medley of fluffy rice, colorful veggies, and savory seasonings, delivering a satisfying and flavorful meal in every bite.'}
    ],
    Salads: [
        {id:51, name: "Zesty Chicken Bowl", price: {small: "750", medium: "950", large: "1250"}, 
        image: "/chickenBwl.png", desc: 'Fresh, fast, and flavorful. Tender grilled chicken and creamy avocado meet a crisp medley of seasonal greens and veggies. Topped with a zingy herb vinaigrette.'},
        {id:52, name: "Atlantic Salmon Garden Salad", price: {small: "850", medium: "1050", large: "1350"},
         image: "/img4.png", desc: 'Premium pan-seared salmon served over a bed of baby spinach, cherry tomatoes, and balsamic glaze for a light yet filling meal that satisfies.'},
         {id:53, name: "Caesar Salad", price: {small: "850", medium: "1050", large: "1350"},
         image: "/salad2.png", desc: 'A classic favorite with crisp romaine lettuce, creamy Caesar dressing, and crunchy croutons for a satisfying and delicious meal.'}
    ],

    Noodles:[
        {id:101, name: "SeaFood Noodles", price: {small: "850", medium: "1050", large: "1350"},
         image: "/seafoodnoodle.png", desc: 'Premium pan-seared salmon served over a bed of baby spinach, cherry tomatoes, and balsamic glaze for a light yet filling meal that satisfies.'},
         {id:102, name: "Vegetable Noodles", price: {small: "750", medium: "950", large: "1250"},
         image: "/noodle2.png", desc: 'A vibrant medley of fresh vegetables and noodles in a savory sauce, delivering a satisfying and healthy meal in every bite.'},
         {id:103, name: "Beef Noodles", price: {small: "950", medium: "1150", large: "1450"},
         image: "/noodle3.png", desc: 'Rich and hearty beef noodles with tender chunks of beef, aromatic spices, and a savory broth for a satisfying meal.'}
    ]
};

export const allFoodItems = Object.values(foodItems).flat();