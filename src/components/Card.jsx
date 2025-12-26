import React from 'react'

const Card = (props) => {
  return (
    <div className='grid gap-4 bg-blue-500 grid-cols-2 w-[25%] p-9'>
        {props.tital}
      <div className="h-35 w-35 bg-red-500">img1
        <p className='"mt-2 text-sm text-gray-700 leading-snug'>hello</p>
      </div>
      <div className="h-35 w-35 bg-red-500">img2</div>
      <div className="h-35 w-35 bg-red-500">img3</div>
      <div className="h-35 w-35 bg-red-500">img4</div>
     
    </div>
  )
}

export default Card
