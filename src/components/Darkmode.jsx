import React from 'react'
import { useState } from 'react'

const Darkmode = () => {
    const [dark,setdark] = useState(false)
  return (
    <div>
      
    <div  style={{
        padding: "20px",
        background: dark ? "#111" : "#f5f5f5",
        color: dark ? "#fff" : "#000",
        minHeight: "100vh",
      }}>

      </div>

       <button onClick={() => setdark(!dark)}>
        {dark ? "Light Mode" : "Dark Mode"}
      </button>
    </div>
  )
}

export default Darkmode
