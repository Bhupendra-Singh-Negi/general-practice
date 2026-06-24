import React, { useMemo, useState } from 'react'

function Memo(){
  const [myNumber, setMyNumber] = useState(0);
    const [count, setCount] = useState(0);
    const square = useMemo(() => myNumber * myNumber, [myNumber]);
    return (
      <>
        <input
          type="number"
          value={myNumber}
          onChange={(e) => setMyNumber(e.target.value)}
        />
        <h3>square:- {square}</h3>
        <button onClick={() => setCount(count + 1)}>Count</button>
        <span> {count}</span>
      </>
    );
}

export default Memo