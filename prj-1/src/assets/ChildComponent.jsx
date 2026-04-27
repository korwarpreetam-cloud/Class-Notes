import React, { useEffect } from 'react'


const ChildComponent = () => {
    useEffect(()=>{
        console.log("component mounted")
    return () => {
      console.log("Component unmounted!");
    };
  }, []);
    
  return (
    <div>
      <p>I am the Child Component!</p>
    </div>
  )
}

export default ChildComponent
