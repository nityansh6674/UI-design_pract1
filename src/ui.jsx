import React from 'react'
import Navbar from './comp/Navbar/Navbar.jsx'
import Nab from './comp/Navbar/Nab.jsx'
import Page1 from './comp/Page1/Page1.jsx'
import Page2 from './comp/Page2/apage2.jsx'
import Page3 from './comp/Page3/page3.jsx'

const UI = ({cardData}) => {
  return (
    <div className=' bg-white h-screen gap-2'>
     <Navbar /> 
     <Nab />
     <Page1 cardData={cardData} />
      <Page2 />
      <Page3 />
    </div>
  )
}


export default UI
