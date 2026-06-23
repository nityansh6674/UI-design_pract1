import React from 'react'
import { Zap } from 'lucide-react'
import Semi_card from './semi_card.jsx'

const Left = () => {
  return (
    <div className='gap-4 w-40% h-full px-2 flex flex-col'>
      <p className='flex flex-col font-bold text-[40px] py-1 px-4 '>E-Com Market is expected to exceed 
        <span className='text-[40px] bg-amber-200 font-bold w-40 rounded-full' >$300B</span> in 2027.
      </p>
<Zap size={36} color="#000000" />       
 <p className='text-[18px] leading-7'>
        In India MSME contribution to e-tasking sales is expected to grow
        between 80% to 70% annually to reach USD $500B by FY-2027
      </p>

      {/* lower cards wrapper */}
      <div className='mt-auto w-full'>
    
 <Semi_card />
 </div>
    </div>
  )
}

export default Left