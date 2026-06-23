import React from 'react'

const Rightcard = (elem) => {
  return (
    <div className='relative w-1/3 h-full overflow-hidden rounded-3xl shadow-md'>
  <img
    src={elem.image}
    className='absolute inset-0 h-full w-full object-cover'
  />
  <div className="absolute inset-0 bg-white top-4 w-7 left-4 h-7 rounded-full flex items-center justify-center"> {elem.id} </div>

  <div className="absolute inset-0 bg-black/30"></div>

  <div className="absolute bottom-4 left-4 right-4 z-10 text-white">
    <p className="text-[20px] leading-4">
      {elem.text}
    </p>

    <button className="mt-3 bg-blue-500 rounded-full px-3 py-1 text-[11px] w-fit pointer-events-auto">
      {elem.label}
    </button>
  </div>
</div>   
  )
}

export default Rightcard
