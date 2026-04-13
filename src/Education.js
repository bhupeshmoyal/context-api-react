import React from 'react'
import ContextData from './ContextData';
function Education() {
    let data = React.useContext(ContextData)
    return (
        <div style={{ backgroundColor: "skyblue", color: "white", padding: "20px" }}>
            <h1 style={{ color: "black" }}>Education: Welcome to the Education section</h1>
            <p style={{ color: "black" }}>
                Current Data: <span style={{ color: "Purple" }}>{data === "Education" ? "Education" : "No Data"}</span>
            </p>
        </div>
    )
}

export default Education
