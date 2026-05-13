import React, { useEffect, useState } from "react"
import axios from "axios"

function OrderStatus({ orderId }) {

    const [status, setStatus] = useState("")

    useEffect(() => {

        axios.get("http://localhost:5000/api/order/all")
            .then(res => {

                const order = res.data.find(o => o._id === orderId)

                if (order) setStatus(order.orderStatus)

            })

    }, [])

    return (

        <div>

            <h2>Your Order Status</h2>

            <h3>{status}</h3>

        </div>

    )

}

export default OrderStatus