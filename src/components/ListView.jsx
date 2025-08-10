function ListCard({ list, onRemove, onReset, onSort, isSorted }) {
    return (
      <div className="card">
        <div className="list-header">
          <h3>Numbers List</h3>
          <div>
            <button className="reset-btn" onClick={onReset}>Reset</button>
            <button className="sort-btn" onClick={onSort}>
              Sort {isSorted ? "↓" : "↑"}
            </button>
          </div>
        </div>
  
        <ul className="number-list">
          {list.map((num, index) => (
            <li key={index}>
              {num} <span className="index">#{index + 1}</span>
              <button
                className="remove-btn"
                onClick={() => onRemove(index)}
              >
                ×
              </button>
            </li>
          ))}
          <li className="total-box">Total numbers: {list.length}</li>

        </ul>
  
        


      </div>
    );
  }
  
  export default ListCard;
  