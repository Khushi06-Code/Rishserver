const mongoose = require("mongoose");
const Menu = require("./models/Menu");

mongoose.connect("mongodb://127.0.0.1:27017/rishserver");

const menuItems = [

    {
        name: "Burger",
        price: 120,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=400&q=80"
    },

    {
        name: "Pizza",
        price: 250,
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=400&q=80"
    },

    {
        name: "French Fries",
        price: 90,
        image: "https://images.unsplash.com/photo-1576107232684-1279f390859f?auto=format&fit=crop&w=400&q=80"
    },

    {
        name: "Pasta",
        price: 180,
        image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=400&q=80"
    },

    {
        name: "Veg Biryani",
        price: 200,
        image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=400&q=80"
    },

    {
        name: "Paneer Tikka",
        price: 220,
        image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=400&q=80"
    },

    {
        name: "Sandwich",
        price: 110,
        image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=400&q=80"
    },

    {
        name: "Cold Coffee",
        price: 130,
        image: "https://images.unsplash.com/photo-1578898887932-dce23a595ad4?auto=format&fit=crop&w=400&q=80"
    },

    {
        name: "Chocolate Shake",
        price: 150,
        image: "https://images.unsplash.com/photo-1553177595-4de2bb0842b9?auto=format&fit=crop&w=400&q=80"
    },

    {
        name: "Green Salad",
        price: 100,
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=400&q=80"
    },

    {
        name: "Noodles",
        price: 160,
        image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=400&q=80"
    },

    {
        name: "Momos",
        price: 140,
        image: "https://images.unsplash.com/photo-1625220194771-7ebdea0b70b9?auto=format&fit=crop&w=400&q=80"
    },

    {
        name: "Spring Roll",
        price: 150,
        image: "https://images.unsplash.com/photo-1626804475297-41609ea005eb?auto=format&fit=crop&w=400&q=80"
    },

    {
        name: "Cheese Burger",
        price: 160,
        image: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=400&q=80"
    },

    {
        name: "Veg Pizza",
        price: 240,
        image: "https://images.unsplash.com/photo-1590947132387-155cc02f3212?auto=format&fit=crop&w=400&q=80"
    }

];

async function seedMenu() {

    await Menu.deleteMany({});

    await Menu.insertMany(menuItems);

    console.log("Menu Items Added Successfully");

    mongoose.connection.close();

}

seedMenu(); 