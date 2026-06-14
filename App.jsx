import { useState } from "react";
import Clock from "./Clock";
import Component1 from "./Component1";


function App(){
  const [color,setColor] = useState("red");
  return(
    <div>
      <h1>Nested Loops</h1><hr />
      <h3>Digital Clock</h3>
      <div>
        <select onChange={(e)=> setColor(e.target.value)}>
          <option value="red">Red</option>
          <option value="blue">Blue</option>
          <option value="green">Green</option>
          <option value="orange">Orange</option>
        </select>
        <h3>{color}</h3>
      </div>
      <Clock user={color} />
      <hr />
      <Component1 />
    </div>
  )
}

export default App;