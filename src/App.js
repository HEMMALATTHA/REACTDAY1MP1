
import './App.css';
import React from "react";
import Bio from "./Bio";

function App() {
  return (
    <div>
      <h1>Mini Project 1: Personal Bio</h1>
      {/* Passing props */}
      <Bio 
        name="Hemmalattha" 
        age="29" 
        bio="I am a React developer who loves building web apps and learning new technologies." 
      />
    </div>
  );
}

export default App;