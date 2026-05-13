import React, { useEffect, useState } from "react"
import axios from "axios"

function Kitchen() {

    const [orders, setOrders] = useState([])

    useEffect(() => {

        axios.get("http://localhost:5000/api/order/all")
            .then(res => setOrders(res.data))

    }, [])

    const updateStatus = async (id, status) => {

        await axios.put(
            `http://localhost:5000/api/order/status/${id}`,
            { orderStatus: status }
        )

        window.location.reload()

    }

    return (

        <div style={{ padding: "30px" }}>

            <h2>Kitchen Dashboard</h2>

            {orders.map(order => (

                <div key={order._id}
                    style={{
                        border: "1px solid grey",
                        padding: "20px",
                        margin: "10px"
                    }}>

                    <h3>Order #{order._id}</h3>

                    <p>Total: ₹{order.total}</p>

                    <p>Status: {order.orderStatus}</p>

                    <button onClick={() => updateStatus(order._id, "Preparing")}>
                        Preparing
                    </button>

                    <button onClick={() => updateStatus(order._id, "Ready")}>
                        Ready
                    </button>

                </div>

            ))}

        </div>

    )

}

export default Kitchen