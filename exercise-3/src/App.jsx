import React from "react";
import { use } from "react";
import { useState } from "react";

function App() {
  /* You will need to use many state to keep the inut values and other needs */
  const [A, setA] = useState(0); 
  const [B, setB] = useState(0); 
  const [event, setEvent] = useState(false);
  const [result, setResult] = useState();
  const [error, setError] = useState(true);

  /* You will need some function to handle the key pressed and button events */
  function eventOn(){
    setEvent(true);
  }

  function handleKeyPress (){
    if (isNaN(A) || isNaN(B))  {

      setResult("A and B shall be numbers !")
      setError(true);
    }
    else{
      return setResult(A + B);
    }
  }
  function onA(number){
    return setA(Number(number.target.value))
  }
  function onB(number){
    return setB(Number(number.target.value))
  }


  return (
    <main>
      <h1>Calculator</h1>

      <label>A =</label>
      <input  onKeyUp={onA} />

      <label>B =</label>
      <input  onKeyUp={onB} />

      <label>A + B =</label>

      {/* When Compute buton is clicked, this input display the sum of the 2 numbers, or the error message in RED */}
      <input disabled value={result} style={{color : error ? "red" : ""}} />
      <button onClick={handleKeyPress}>Compute</button>
    </main>
  );
}

export default App;
