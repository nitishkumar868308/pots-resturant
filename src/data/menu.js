
export const categories = [
    "All",
    "Starters",
    "Main Course",
    "Pasta",
    "Desserts",
    "Beverages",
];

export const menuItems = [
    {
        id: 1,
        name: "Golden Truffle Arancini",
        category: "Starters",
        description: "Crispy risotto bites with wild mushrooms, parmesan and truffle aioli.",
        price: 549,
        tag: "Chef's Special",
        image:
            "https://images.unsplash.com/photo-1547592180-85f173990554?w=1000&q=90",
        vegetarian: true,
    },
    {
        id: 2,
        name: "Burrata Garden Salad",
        category: "Starters",
        description: "Fresh burrata, heirloom tomatoes, basil and aged balsamic.",
        price: 649,
        tag: "Popular",
        image:
            "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=1000&q=90",
        vegetarian: true,
    },
    {
        id: 3,
        name: "Herb Crusted Salmon",
        category: "Main Course",
        description: "Pan-seared salmon with seasonal vegetables and lemon butter sauce.",
        price: 1199,
        tag: "Signature",
        image:
            "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=1000&q=90",
        vegetarian: false,
    },
    {
        id: 4,
        name: "Wild Mushroom Risotto",
        category: "Main Course",
        description: "Creamy arborio rice with wild mushrooms, parmesan and fresh herbs.",
        price: 899,
        tag: "Chef's Special",
        image:
            "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=1000&q=90",
        vegetarian: true,
    },
    {
        id: 5,
        name: "Truffle Garden Pasta",
        category: "Pasta",
        description: "Handcrafted pasta tossed in a rich truffle cream sauce.",
        price: 849,
        tag: "Popular",
        image:
            "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=1000&q=90",
        vegetarian: true,
    },
    {
        id: 6,
        name: "Creamy Pesto Linguine",
        category: "Pasta",
        description: "Fresh linguine with basil pesto, parmesan and toasted pine nuts.",
        price: 799,
        tag: "",
        image:
            "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=1000&q=90",
        vegetarian: true,
    },
    {
        id: 7,
        name: "Chocolate Fondant",
        category: "Desserts",
        description: "Warm chocolate cake with a molten centre and vanilla ice cream.",
        price: 499,
        tag: "Must Try",
        image:
            "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=1000&q=90",
        vegetarian: true,
    },
    {
        id: 8,
        name: "Classic Tiramisu",
        category: "Desserts",
        description: "Italian mascarpone cream layered with espresso-soaked sponge.",
        price: 449,
        tag: "Popular",
        image:
            "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=1000&q=90",
        vegetarian: true,
    },
    {
        id: 9,
        name: "Signature Iced Coffee",
        category: "Beverages",
        description: "Slow-brewed coffee, chilled milk and a delicate caramel finish.",
        price: 299,
        tag: "",
        image:
            "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=1000&q=90",
        vegetarian: true,
    },
    {
        id: 10,
        name: "Fresh Berry Cooler",
        category: "Beverages",
        description: "A refreshing blend of seasonal berries, citrus and mint.",
        price: 349,
        tag: "Refreshing",
        image:
            "https://images.unsplash.com/photo-1513558161293-cdaf765edfd4?w=1000&q=90",
        vegetarian: true,
    },
];

export const formatPrice = (price) =>
    new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0,
    }).format(price);
