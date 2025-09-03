import React, { useState } from "react";

export default function ChangeButtonColor() {
  const colors = [
    "violet",
    "indigo",
    "blue",
    "green",
    "yellow",
    "orange",
    "red",
  ];
  const [curColor, setColor] = useState(0);
  const [curCount, setCount] = useState(0);
  const changeColor = () => {
    setCount(curCount < 7 ? curCount + 1 : 0);
    setColor(colors[curCount]);
  };
  return (
    <>
      <center>
        <button
          onClick={changeColor}
          style={{
            width: "500px",
            height: "100px",
            backgroundColor: curColor,
            color: "black",
            fontSize: "24px",
            fontWeight:"900"
          }}
        >
          Press To Change Color
        </button>
      </center>
    </>
  );
}
