import React, { useState } from 'react'

export default function useStateColor() {
    const [color, setColor] =  useState("red");
    const colors = [
        {label: "red", value: "red"}
        ,{label: "green", value: "green"},
        {label: "blue", value: "blue"},
        {label: "yellow", value: "yellow"}
    ];
    const onChangeColor = (e) =>{
        console.log(e)
        setColor(e.target.value)
    }
    console.log(colors, "color")
  return (
    <>
    <select value={color} onChange={onChangeColor}>
        {colors.map((color)=>{
            return <option value={color.value}>{color.label}</option>
        })}
        </select>
        <center>
            <div 
        style={{
            backgroundColor: color,
            width: "100px",
            height: "100px",
            margin: "15px 0 0",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
        }}></div>
        </center>
        

    </>
  )
}
