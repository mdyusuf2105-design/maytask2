import React from "react";

export default function Empdetails(props) {
  return (
    <div style={{ padding: "20px", border: "1px solid #ccc", margin: "20px" }}>

      <p>User 1 → {props.name1}, {props.age1}, {props.city1}</p>
      <br></br>
      <p>User 2 → {props.name2}, {props.age2}, {props.city2}</p>
      <br></br>
      <p>User 3 → {props.name3}, {props.age3}, {props.city3}</p>
      <br></br>
      <p>User 4 → {props.name4}, {props.age4}, {props.city4}</p>
      <br></br>
      <p>User 5 → {props.name5}, {props.age5}, {props.city5}</p>

    </div>
  )
}