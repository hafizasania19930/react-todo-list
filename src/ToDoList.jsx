import React, { useState } from "react";
import "./style.css";

function ToDoList() {

  let [todolist, settodolist] = useState([]);

  let saveTodoList = (event) => {
    event.preventDefault();

    let toname = event.target.toname.value;

    if (!todolist.includes(toname)) {
      let result = [...todolist, toname];
      settodolist(result);
    } else {
      alert("Data already exists");
    }

    event.target.reset(); // clears input
  };

  let list = todolist.map((value, index) => {
    return (
      <ToDoListItem value={value} key={index} indexNumber={index} 

      todolist={todolist}
      settodolist= {settodolist}
      />
    );
  });

  return (
    <div className="App">
      <h1>TO DO LIST</h1>

      <form onSubmit={saveTodoList}>
        <input
          className="input-area"
          type="text"
          placeholder="Enter Text"
          name="toname"
        />
        <button>Save</button>
      </form>

      <ul className="outerDiv">
        {list}
      </ul>
    </div>
  );
}

export default ToDoList;


function ToDoListItem({value, indexNumber, todolist,settodolist}) {
let deleteRow =()=>{
          
           let finalData= todolist.filter((v,i)=>i!= indexNumber)
           settodolist(finalData)
    }
  return (
    <li>
    {indexNumber+1}  {value} <span onClick={deleteRow}>&times;</span>
    </li>
  );
}