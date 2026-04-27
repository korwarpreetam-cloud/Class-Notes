import React from 'react'
import { useState } from 'react'
function TempratureStatus({temprature}){
  if (temprature === "") {
    return <p>Please enter a temperature.</p>;
  }
  const temp= parseFloat(temprature);
  if (isNaN(temp)) {
    return <p>Invalid input. Please enter a valid number.</p>;
  }
  return(
    <div>
    {temp> 35 ?(
      <p>Ststus Hot </p>
    ):
    (
      <p>status cold</p>
    )
  
}
</div>
  );
}


const App = () => {
  const [temprature,setTemprature]=useState("");



  return (

    <div>
      <h2>temprature ststus </h2>
      <label>enter temprature </label><br/>
      <input
      type='number'
      value={temprature}
      onChange={(e)=>setTemprature(e.target.value)}
      />
      <TempratureStatus temprature={temprature}/>
    </div>
  )
}

export default App
