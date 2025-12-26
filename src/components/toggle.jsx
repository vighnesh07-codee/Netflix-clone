import React, { useState } from 'react'

const Toggle = () => {

  const [show,setshow]  = useState(true);
  
  return (
    <div>
    
    <div>
      <button onClick={ () => setshow(!show)}>
        {show ? "Hide" : "Show"}
      </button>


      
    </div>
    {  show &&  <p>this is content to give me </p>}
    </div>
  )
}

export default Toggle;
