import logo from './logo.svg';
import './App.css';
import ContextData from './ContextData';
import Pharma from './Pharma';
import Realstate from './Realstate';
import { useState } from 'react';
import Education from './Education';

function App() {

  let [data, setData] = useState("Marketing")

  return (
    <div style={{ backgroundColor: "blue", color: "white", padding: "20px" }}>
      <h1>App</h1>
      <ContextData.Provider value={data}>
        <select onChange={(e) => setData(e.target.value)}>
          <option value="Marketing">Select an option</option>
          <option value="Realstate">Realstate</option>
          <option value="Pharma">Pharma</option>
          <option value="Education">Education</option>
        </select>

        <button onClick={() => setData("")} style={{ margin: "10px" }}>Clear Data</button>
        <Pharma />
        <Realstate />
        <Education />
      </ContextData.Provider>
    </div>
  );
}

export default App;
