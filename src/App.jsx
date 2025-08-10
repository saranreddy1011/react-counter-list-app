import { useState } from "react";
import CounterCard from "./components/Counter";
import "./App.css";
import ListCard from "./components/ListView";

function App() {
  const [count, setCount] = useState(0);
  const [list, setList] = useState([]);
  const [isSorted, setIsSorted] = useState(false);

  const increment = () => setCount(count + 1);

  const decrement = () => {
    if (count > 0) setCount(count - 1);
  };

  const addToList = () => {
    if (count > 0) {
      if (list.includes(count)) {
        alert("Number already exists in the list.");
      } else {
        setList([...list, count]);
        setCount(0);
      }
    }
  };
  
  const removeItem = (index) => {
    setList(list.filter((_, i) => i !== index));
  };

  const resetList = () => {
    setList([]);
    setCount(0);
  }

  const sortList = () => {
    let sorted = [...list].sort((a, b) => (isSorted ? a - b : b - a));
    setList(sorted);
    setIsSorted(!isSorted);
  };


  return (
    <div className="app">
      <h2>Counter & List App</h2>

      <CounterCard
        count={count}
        onIncrement={increment}
        onDecrement={decrement}
        onAdd={addToList}
      />

      <ListCard
        list={list}
        onRemove={removeItem}
        onReset={resetList}
        onSort={sortList}
        isSorted={isSorted}
      />
    </div>
  );
}

export default App;
