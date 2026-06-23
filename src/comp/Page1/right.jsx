import React from 'react'
import Rightcard from './right_card.jsx'
const Right = ({cardData}) => {
  return (
    <div className='text-black gap-4 px-4 py-2 h-full w-2/3 bg-white flex-row flex translate-r-[15vw] shadow-md rounded-3xl'>
      {cardData.map((card) => (
        <Rightcard id={card.id} image={card.image} text={card.text} label={card.label} />
      ))}
    </div>
  )
}

export default Right
