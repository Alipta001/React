import React, { useState } from "react";
import styles from  "./faq.module.css";

export default function Faq() {
  const items = [
    { id: 1, question: "What is your name?", answer: "Alipta Ghosh" },
    { id: 2, question: "Where you live?", answer: "kolkata" },
    { id: 3, question: "What is your name?", answer: "raju" },
  ];
  const[cur, set] = useState(null)
  const open = (id) =>{
    set(cur===id? null:id)
  }
  return (
    <>
      <div className= {`${styles.container} ${styles.gap}`}>
        {items.map((item) => {
          return <div className="faqItems"  key={item.id} onClick={()=>open(item.id)} style={{
            cursor: "pointer"
          }}>
            <h2>{item.question}</h2>

            {cur===item.id && (
              <p>{item.answer}</p>
            )}

          </div> 
          
        })}
      </div>
    </>
  );
}
