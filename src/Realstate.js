import React from 'react'
import ContextData from './ContextData';
function Realstate() {
    let data = React.useContext(ContextData)
    return (
        <div style={{ backgroundColor: "red", color: "white", padding: "20px" }}>
            <h1>Realstate: Welcome to the Realstate section</h1>
            <p> Current Data: <span style={{ color: "Purple" }}>{data == "Realstate" ? "Realstate" : "No Data"}</span></p >
        </div >
    )
}

export default Realstate
