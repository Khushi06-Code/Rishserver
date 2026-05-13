import React, { useState } from "react"
import axios from "axios"

function Admin() {

    const [name, setName] = useState("")
    const [price, setPrice] = useState("")
    const [image, setImage] = useState("")

    const addFood = async () => {

        await axios.post("http://localhost:5000/api/menu/add", {

            name,
            price,
            image

        })

        alert("Item Added")

    }

    return (

        <div style={{ padding: "40px" }}>

            <h2>Admin Panel</h2>

            <input
                placeholder="Food Name"
                onChange={(e) => setName(e.target.value)}
            />

            <br /><br />

            <input
                placeholder="Price"
                onChange={(e) => setPrice(e.target.value)}
            />

            <br /><br />

            <input
                placeholder="Image URL"
                onChange={(e) => setImage(e.target.value)}
            />

            <br /><br />

            <button onClick={addFood}>
                Add Food
            </button>

        </div>

    )

}

export default Admin