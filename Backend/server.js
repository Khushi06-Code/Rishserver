const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")

const menuRoutes = require("./routes/menu")
const orderRoutes = require("./routes/order")

const app = express()

app.use(cors())
app.use(express.json())


mongoose.connect("mongodb://127.0.0.1:27017/rishserver")
    .then(() => console.log("MongoDB Connected"))

app.use("/api/menu", menuRoutes)
app.use("/api/order", orderRoutes)

app.listen(5000, () => {
    console.log("Server running on port 5000")
})