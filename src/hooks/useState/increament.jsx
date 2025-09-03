import React, { useState} from 'react';
export default function Increament(){
    const [count, setCount] = useState(0);
    console.log(count);
    const increament = () =>{
        if(count<10)
        setCount(count+1);
     if(count>10){
        alert("count completed")
    }
    }
    
    const decreament = () =>{
        if(count>0)
        setCount(count-1);
    if(count==0){
        alert("lower limit reached")
    }
  }
    if(count>=10){
        alert("count completed")
    }
    
    return(
        <>
        <h1>{count}</h1>
        <button onClick={increament}>+</button>
        <button onClick={decreament}>-</button>
        </>
    )
}