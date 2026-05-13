import React from "react"
import { QRCodeCanvas } from "qrcode.react"

function TableQR() {

    return (

        <div style={{ textAlign: "center" }}>

            <h2>Table 1 QR</h2>

            <QRCodeCanvas
                value="http://localhost:3000/menu?table=1"
                size={250}
            />

        </div>

    )

}

export default TableQR