import React, { useState } from 'react'

const Input = () => {

    const [text,getext] = useState("")

  return (
    <div>
      <div>
           <input
        type="text"
        placeholder="Enter name"
        value={text}
        onChange={(e) => console.log(getext(e.target.value))}
      />
      <p>Your name: {text}</p>
      </div>
    </div>
  )
}

export default Input
