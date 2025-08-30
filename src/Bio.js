// Bio.js
import React from "react";
import "./Bio.css";  // import external CSS

// props: name, age, bio
function Bio(props) {
  return (
    <div className="bio-card">
      <h2>{props.name}</h2>
      <p><strong>Age:</strong> {props.age}</p>
      <p className="bio-text">{props.bio}</p>
    </div>
  );
}

export default Bio;
