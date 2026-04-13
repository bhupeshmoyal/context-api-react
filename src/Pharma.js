import React from 'react'
import ContextData from './ContextData';
function Pharma() {
    let data = React.useContext(ContextData)
    return (
        <div style={{ backgroundColor: "green", color: "white", padding: "20px" }}>
            <h1>Pharma: Welcome to the Pharma section</h1>
            <p>Current Data: <span style={{ color: "Purple" }}>{data == "Pharma" ? "Pharma" : "No Data"}</span></p>
        </div>
    )
}

export default Pharma
