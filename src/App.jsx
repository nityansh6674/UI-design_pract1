import React from 'react'
import UI from './ui.jsx'

const App = () => {
  const cardData = [
  {
    id: 1,
    image:
      "https://media.istockphoto.com/id/1587604256/photo/portrait-lawyer-and-black-woman-with-tablet-smile-and-happy-in-office-workplace-african.jpg?s=612x612&w=0&k=20&c=n9yulMNKdIYIQC-Qns8agFj6GBDbiKyPRruaUTh4MKs=",
    text: "Prime customers, that have access to bank credit and are satisfied with the current product",
    label: "Satisfied",
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=800&auto=format&fit=crop",
    text: "Prime customers, that have access to bank credit and are not satisfied with the current service",
    label: "Underserved",
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=800&auto=format&fit=crop",
    text: "Customers from non-prime and sub-prime segments with no access to bank credit",
    label: "Underbanked",
  },
]
return (
  <UI cardData={cardData} />
)
}


export default App
