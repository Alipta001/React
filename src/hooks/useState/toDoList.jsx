/* import React, { useState, useEffect } from "react";
import styles from "./toDoList.module.css";

export default function ToDoList() {
  const [curText, setText] = useState("");
  const [items, setItem] = useState([]);

  useEffect(() => {
    const storedItems = JSON.parse(localStorage.getItem("todoItems"));
    if (storedItems) {
      setItem(storedItems);
    }
  }, []);

  // Save items to localStorage whenever items state changes
  useEffect(() => {
    localStorage.setItem("todoItems", JSON.stringify(items));
  }, [items]);












  const display = () => {
    if(curText === ""){
        alert("Enter valid text")
    }else{
      if(items.length=== null){
        setText("Your list is empty")
      }
        setItem([...items, curText]);
        setText("")
    }
    console.log(items);
  };
  return (
    <>
    <div className={`${styles.header}`}>
      <h1>WHAT'S UP</h1>
    </div>
      <div className={`${styles.container} ${styles.gap}`}>
        <div className={styles.inputField}>
          <input
            type="text"
            value={curText}
            placeholder="Add Your Work To Do"
            onChange={(e) => {
              setText(e.target.value);
            }}

            onKeyDown={(e)=>{
              if(e.key === "Enter")
                display();
            }}
          />
          <button className={styles.addBtn} onClick={display}>
            ADD
          </button>
        </div>
        <div className={`${styles.display}`}>
          {items.length === 0 ? (
            <p className={`${styles.emptyText}`}>OOP'S Your List Is Empty</p>
          ):
          <ol>
            {items.map((item) => (
              <li key={item.charAt(0)} >
                <p className={`${styles.text}`}>{item}</p>
                <button>DELETE</button>
                <hr />
              </li>
            ))}
          </ol>
}
        </div>
      </div>
    </>
  );
}
 */

import React, { useState, useEffect } from "react";
import styles from "./toDoList.module.css";

export default function ToDoList() {
  const [curText, setText] = useState();
  const [curDate, setDate] = useState()
  const [items, setItem] = useState([]);
  

  useEffect(() => {
    const storedItems = localStorage.getItem("todoItems");
    if (storedItems) {
      setItem(JSON.parse(storedItems));
    }
  }, []);

  useEffect(() => {
    if (items.length > 0) {
      localStorage.setItem("todoItems", JSON.stringify(items));
    } else {
      localStorage.removeItem("todoItems");
    }
  }, [items]);

  const display = () => {
    if (curText.trim() === "") {
      alert("Enter valid text");
    } else {
      setItem((prevItems) =>[...prevItems, {
        work:curText, date: curDate
    }
  ]);
      setText("");
      setDate()
    }
  };
  console.log(items.length)

  const deleteItem = (index) => {
    const updatedItems = [...items];
    updatedItems.splice(index, 1);
    setItem(updatedItems);
  };

  const clearAll = () => {
    if (window.confirm("Are you sure you want to clear the entire list?")) {
      setItem([]);
    }
  };

  return (
    <>
      <div className={`${styles.header}`}>
        <h1>WHAT'S UP</h1>
      </div>
      <div className={`${styles.container} ${styles.gap}`}>
        <div className={`row ${styles.row}`}>
          <div className={`col-12 col-sm-4 mb-3 ${styles.inputField}`}>
            <input
              type="text"
              value={curText}
              placeholder="Add Your Work To Do"
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") alert("Enter Date")
              }}
            />
          </div>
          <div className={`col-12 col-sm-4 mb-3  ${styles.inputField}`}>
            <input
              type="datetime-local"
              value={curDate} 
              placeholder="Add Your Work To Do"
              onChange={(e) => setDate(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") display();
              }}
            />
          </div>
          <div className={`col-12 col-sm-4 mb-3`}>
            <button className={styles.addBtn} onClick={display}>
              ADD
            </button>
          </div>
        </div>

        <div className={`${styles.display}`}>
          {items.length === 0 ? (
            <p className={`${styles.emptyText}`}>OOP'S Your List Is Empty</p>
          ) : (
            <>
              {items.map((item, index) => (
                <div className="row">
                  <div className="col">
                    <ol>
                      <li key={item.date}>
                        <p className={`${styles.text}`}>{item.work}</p>
                      </li>
                    </ol>
                  </div>
                  <div className="col">{item.date}</div>
                  <div className="col">
                    <button onClick={() => deleteItem(index)}>DELETE</button>
                  </div>
                </div>
              ))}

              <button className={styles.clearAllBtn} onClick={clearAll}>
                CLEAR ALL
              </button>
            </>
          )}
        </div>
      </div>
    </>
  );
}
