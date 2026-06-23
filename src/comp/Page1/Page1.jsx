import React from 'react'
import Left from './Left.jsx'
import Right from './right.jsx'
const Page1 = ({cardData}) => {
  return (
    <div className='py-10 h-screen px-18 bg-white flex justify-between hover:scale-105 items-center gap-4'> 
      <Left />
      <Right cardData={cardData} />
    </div>
  )
}

export default Page1