import React from 'react'
import Left from './left.jsx'

const Bottom = () => {
  return (
    <div className='py-10 px-18 bg-white flex rounded-[30px] mx-auto justify-between hover:scale-100 items-center gap-4'> 
      <Left />
      <img  className="w-full max-h-125 object-contain border-2"
      src="https://www.thebusinessresearchcompany.com/_next/image?url=https%3A%2F%2Fd1lt5802h39cn9.cloudfront.net%2Fgraphs%2Fecommerce_global_market_report_graphname.webp&w=1920&q=75"
      alt='graph'
       />
    </div>
  )
}

export default Bottom
