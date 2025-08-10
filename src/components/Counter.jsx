function CounterCard({ count, onIncrement, onDecrement, onAdd }) {
    return (
      <div className="card">
        <h3>Counter</h3>
        <div className="counter-controls">
          <button onClick={onDecrement} className="circle-btn">-</button>
          <span className="count">{count}</span>
          <button onClick={onIncrement} className="circle-btn">+</button>
        </div>
        <button className="add-btn" onClick={onAdd}>
          Add to List
        </button>
      </div>
    );
  }
  
  export default CounterCard;
  