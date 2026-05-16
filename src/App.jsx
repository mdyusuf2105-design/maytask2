import React from "react";
import Empdetails from "./Empdetails";

export default function App() {

  const name1 = "Yusuf";
  const age1 = 21;
  const city1 = "Kumbakonam";

  const name2 = "Deva";
  const age2 = 22;
  const city2 = "Chennai";

  const name3 = "Sundar";
  const age3 = 23;
  const city3 = "Bangalore";

  const name4 = "Rav";
  const age4 = 24;
  const city4 = "Hyderabad";

  const name5 = "Sun";
  const age5 = 25;
  const city5 = "Mumbai";

  return (
    <div>
      <Empdetails 
       name1={name1} age1={age1} city1={city1}
       name2={name2} age2={age2} city2={city2} 
       name3={name3} age3={age3} city3={city3} 
       name4={name4} age4={age4} city4={city4}
       name5={name5} age5={age5} city5={city5} />
    </div>
  )
}