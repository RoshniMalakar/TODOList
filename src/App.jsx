import React, { useRef, useState } from "react";
import "./App.css";
function App() {
  const [list, setList] = useState([{ id: 1, todo: "Wakeup on 6AM" }]);
  const input = useRef();
  const add = (e) => {
    e.preventDefault()
    if (editId !== null) {
      setList(
        list.map((item) =>
          item.id === editId ? { ...item, todo: input.current.value } : item,
        ),
      );
      setEditId(null);
    } 
    else if (input.current.value == "") {
      alert("Add something");
    } else {
      const newId = list.length > 0 ? list[list.length - 1].id + 1 : 1;
      const ob = {
        id: newId,
        todo: input.current.value,
      };
      setList([...list, ob]);
    }
    input.current.value = "";
  };
  const ondelete = (id) => {
    setList(list.filter((item) => item.id !== id));
  };
  const [editId, setEditId] = useState(null);
  const update = (id) => {
    const item = list.find((item) => item.id === id);
    input.current.value = item.todo;
    setEditId(id);
  };
  return (
    <div className="main">
      <div className="navbar">To Do List</div>
      <div className="input">
        <input ref={input} type="text" placeholder="Enter To Do" />
        <button onClick={add}>Add</button>
      </div>
      <div className="show">
        {list.map((lst, index) => {
          return (
            <div key={lst.id} className="list">
              <span>
                {index + 1}.&nbsp;{lst.todo}
              </span>
              <button onClick={() => update(lst.id)} className="update">
                Update
              </button>
              <button
                onClick={() => {
                  ondelete(lst.id);
                }}
                className="delete"
              >
                Delete
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default App;
