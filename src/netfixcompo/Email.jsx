import React from 'react'

const Email = () => {
  return (
    <div className="absolute top-[62%] left-1/2 -translate-x-1/2 z-10 w-full px-4 space-y-4">
      <h1 className="text-white text-center ">
        Ready to watch? Enter your email to create or restart your membership.
      </h1>
      <div className='flex z-10 text-white gap-3 items-center justify-center'>
      <input 
      type="email"
      placeholder="Email address"
      className='border h-13 w-1/4 rounded-sm px-3'
       />
      <button className='bg-red-600 h-13 w-1/7 rounded-sm text-2xl font-bold'>Get Started </button>
      </div>
    </div>
  )
}
export default Email
