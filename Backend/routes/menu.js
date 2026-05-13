const express = require("express");
const router = express.Router();
const Menu = require("../models/Menu");


// GET all menu
router.get("/", async (req, res) => {

    try {

        const menu = await Menu.find();

        res.json(menu);

    } catch (error) {

        res.status(500).json({ error: error.message });

    }

});



// ADD menu item
router.post("/add", async (req, res) => {

    try {

        const { name, price, image, category } = req.body;

        const newItem = new Menu({

            name,
            price,
            image,
            category

        });

        const savedItem = await newItem.save();

        res.json(savedItem);

    } catch (error) {

        res.status(500).json({ error: error.message });

    }

});



// UPDATE menu item
router.put("/update/:id", async (req, res) => {

    try {

        const updatedItem = await Menu.findByIdAndUpdate(

            req.params.id,
            req.body,
            { new: true }

        );

        res.json(updatedItem);

    } catch (error) {

        res.status(500).json({ error: error.message });

    }

});



// DELETE menu item
router.delete("/delete/:id", async (req, res) => {

    try {

        await Menu.findByIdAndDelete(req.params.id);

        res.json({ message: "Menu Item Deleted" });

    } catch (error) {

        res.status(500).json({ error: error.message });

    }

});


module.exports = router;