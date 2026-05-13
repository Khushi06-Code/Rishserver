const express = require("express")
const router = express.Router()

const Order = require("../models/Order")

// CREATE ORDER

router.post("/create", async (req, res) => {

    try {

        const { items, total, paymentMethod } = req.body

        const order = new Order({
            items,
            total,
            paymentMethod,
            paymentStatus: paymentMethod === "Cash" ? "Pending" : "Pending",
            orderStatus: paymentMethod === "Cash" ? "Confirmed" : "Pending"
        })

        await order.save()

        res.json(order)

    } catch (err) {
        res.status(500).json({ error: err.message })
    }

})



// GET ALL ORDERS (Admin / Kitchen)

router.get("/all", async (req, res) => {

    const orders = await Order.find()

    res.json(orders)

})



// UPDATE ORDER STATUS (Preparing / Ready)

router.put("/status/:id", async (req, res) => {

    const order = await Order.findByIdAndUpdate(
        req.params.id,
        { orderStatus: req.body.orderStatus },
        { new: true }
    )

    res.json(order)

})



// PAYMENT SUCCESS (QR Payment)

router.post("/payment-success/:id", async (req, res) => {

    const order = await Order.findByIdAndUpdate(

        req.params.id,

        {
            paymentStatus: "Paid",
            orderStatus: "Confirmed"
        },

        { new: true }

    )

    res.json(order)

})

module.exports = router