const mongoose = require("mongoose")

const OrderSchema = new mongoose.Schema({
    items: Array,
    total: Number,
    table: Number,
    paymentStatus: {
        type: String,
        default: "Pending"
    },
    status: {
        type: String,
        default: "pending"
    },
    createdAt: {
        type: Date,
        default: Date.now
    }

})

module.exports = mongoose.model("Order", OrderSchema)