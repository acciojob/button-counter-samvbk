
import React from "react";
import {useState} from "react";
import './../styles/App.css';

const App = () => {
  return (
    const [count,setCount] = useState(0);
    <div>
        <p>Button clicked {count} times</p>
        <button onClick="{() => setCount(count+1)}">Click me</button>
    </div>
  )
}

export default App
