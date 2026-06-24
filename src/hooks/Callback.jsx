import React, { useCallback, useState } from 'react'

const Callback = () => {
    const [count, setCount] = useState(0)
    // const incre=useCallback(()=>{console.log("increase"); return setCount(count+1),[count]})
    // const decre=useCallback(()=>{console.log("decrease"); return setCount(count-1),[count]})
const incre=()=>{
    console.log("increase")
    setCount(count+1)
}
const decre=()=>{
    console.log("decrease")
    setCount(count-1)
}
  return (
    <div>
        <h1> count {count}</h1>
        <button onClick={incre}>Increment</button>
        <button onClick={decre}>Decrement</button>
    </div>
  )
}

export default Callback