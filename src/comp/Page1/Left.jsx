import React from 'react'
import { ArrowUpRight } from 'lucide-react'

const LeftSide = () => {
  return (
   <div className='text-black px-4 h-full py-2 uppercase bg-white rounded-3xl shadow-md item-center w-[50%] flex flex-col font-semibold'>
      <h1 className='text-2xl font-bold leading-10 tracking-wider'>
        Prospective <br /> customers <br /> segmentation
      </h1>

      <h3 className='text-lg font-normal leading-6 tracking-wide mt-4'>
        Depending on customer satisfaction and access to banking product,
        potential target audience can be divided into three group
      </h3>

      <ArrowUpRight size={44} className='mt-auto'  />
    </div>
  )
}

export default LeftSide