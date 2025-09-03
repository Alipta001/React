import React, { useState } from "react";

export default function TakeInput() {
  const [curText, setText] = useState("");
  /* const [submittedText, setSubmittedText] = useState(""); */
  /* const [show, setShow] = useState(false); */
  const display = () => {
    setText(curText);
    alert(curText)
    /* setShow(!show) */
    setText("");
  };

  return (
    <>
      <div
        className="container"
        style={{
          maxWidth: "1320px",
          padding: "0 15px",
          margin: "0 auto",
          display: "flex",
          justifyContent:"space-around",
          alignItems: "center",
        }}
      >
        <input
          type="text"
          value={curText}
          placeholder="Write Your Message"
          onChange={(e) => {
            console.log(e)
            setText(e.target.value);
           }}
            onKeyDown={(e)=>{
              if(e.key === "Enter")
                display();
            }}
          style={{
            width: "80%",
            height: "50px",
            fontSize: "24px",
          }}
        />
        <button
          onClick={display}
          style={{
            width: "10%",
            height: "50px",
          }}
        >
          submit
        </button>
      </div>
     {/*  <div className="container" style={{
          maxWidth: "1320px",
          padding: "0 15px",
          margin: "0 auto",
          display:"flex",
          justifyContent:"center"
        }}>
      <div
        style={{
          width: "max-content",
          height: "200px", 
          fontSize:"24px",
          textAlign:"center"
        }}
      >
        {show && (
          <p>YOUR MESSAGE</p>
  )}
        {submittedText}
      </div>
      </div> */}
    </>
  );
}
