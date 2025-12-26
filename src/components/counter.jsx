import React, { useState } from 'react'

function Counter() {
    const [count, setcount] = useState(0);

  return (
    <>
    <div className="bg-white w-64 h-10 outline-black outline-2 items-center justify-center m-4">
      count with {count}
      <div></div>
    </div>
    <button onClick={() => setcount(count+1)}>click</button>
    </>

  )
}

export default Counter
