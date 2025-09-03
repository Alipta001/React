import React, { useState } from "react";

export default function ChangeColor() {
  const [state, setState] = useState(false);
  const onClick = () => {
    /* if(state == 0){
        setState(1)
     }
     else{
        setState(0)
     }
 */
    setState(!state);
  };

  return (
    <>
      <center>
        <div
          style={{
            width: "400px",
            height: "400px",
          }}
        >
          {state === false && (
            <img
              src="/bulb_off.jpg"
              alt=""
              style={{
                width: "300px",
                height: "300px",
              }}
            />
          )}

          {state === true && (
            <img
              src="/bulb_on.jpg"
              alt=""
              style={{ width: "300px", height: "300px" }}
            />
          )}
        </div>
        <button onClick={onClick}>Change State</button>
      </center>
    </>
  );
}
