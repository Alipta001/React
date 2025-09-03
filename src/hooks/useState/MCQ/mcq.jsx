import React, { useState } from "react";
import styles from "./mcq.module.css";

export default function Mcq() {
  const [curCount, setCount] = useState(1);
  const [curselected, setSelected] = useState(0);
  const [cur, setCur] = useState(1);

  const [curAnswer, setAnswer] = useState([]);
  const items = [
    {
      id: 1,
      question: "what is your name?",
      option1: "Alipta",
      option2: "Raju",
      option3: "Anil",
      option4: "Subho",
    },
    {
      id: 2,
      question: "where you live?",
      option1: "Kolkata",
      option2: "Barrackpore",
      option3: "Howrah",
      option4: "Barasat",
    },
    {
      id: 3,
      question: "what is your hobby?",
      option1: "Gaming",
      option2: "Sleeping",
      option3: "Football",
      option4: "Coding",
    },
  ];

  //array of answers
  const answers = ["1", "2", "4"];

  const selectedAnswers = (optionId, id) => {
    do{
      setAnswer((curAnswer) => {
      console.log(curAnswer)
     const selectedAnswer = [...curAnswer, optionId]
     console.log(selectedAnswer);
     return selectedAnswer
    })}while(id<=items.length)
}


  /*  const checkAnswer = (id) => {
    console.log(id);
    for (let i = 0; i < answers.length; i++) {}
  }; */

  const display = () => {
    setCur((prev) => (prev === items.length ? items.length : prev + 1));
  };
  return (
    <div className={`${styles.container}`}>
      {items.map((item) => {
        if (item.id === cur) {
          return (
            <div className="card" key={item.id}>
              <div className="card-header">{item.question}</div>
              <ol
                className={`list-group list-group-flush ${styles.orderedList}`}
              >
                <li className="list-group-item" onClick={() => setSelected(1)}>
                  {item.option1}
                </li>
                <li className="list-group-item" onClick={() => setSelected(2)}>
                  {item.option2}
                </li>
                <li className="list-group-item" onClick={() => setSelected(3)}>
                  {item.option3}
                </li>
                <li className="list-group-item" onClick={() => setSelected(4)}>
                  {item.option4}
                </li>
              </ol>
              <div className={`${styles.buttons}`}>
                <button>Previous</button>
                <button
                  onClick={() => {
                    display();
                    selectedAnswers(curselected, item.id);
                  }}
                >
                  Next
                </button>
                <button>Submit</button>
              </div>
            </div>
          );
        }
      })}
    </div>
  );
}
