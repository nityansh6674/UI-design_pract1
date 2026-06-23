import React from 'react'
import { AlignCenter, ArrowUpRight } from 'lucide-react'
const Semi_card = () => {
  return (
    <div className='flex gap-4 w-full'>
      
      {/* blue card */}
      <div className='flex-1 bg-blue-600 text-white rounded-3xl p-5 min-h-35'>
        <h1 className=' flex flex-row text-3xl font-bold justify-between'>26.7% <ArrowUpRight style={{ 
        backgroundColor: 'white',borderRadius : '50%', alignItems :'center' , color : 'black'}}/></h1>
       
        <p className='text-sm mt-2 leading-5'>
          Expected annual growth of eCom market size
        </p>
      </div>

      {/* yellow card */}
      <div className='flex-1 bg-lime-300 text-black rounded-3xl p-5 min-h-3xl'>
        <h1 className='text-3xl font-bold flex flex-rowm justify-between'>25%  <ArrowUpRight style={{ 
        backgroundColor: 'white',borderRadius : '50%',border:'2px solid white', alignItems :'center' , color : 'black'}}/> </h1>
        <p className='text-sm mt-2 leading-5'>
          E-com share of the organized retail in 2020
        </p>
      </div>

    </div>
  )
}

export default Semi_card