import React, { Suspense } from 'react'
import Navbar from './components/navbar/Navbar'
import Card from './components/cards/Card'



const App = () => {

  const cardDetails=fetch("https://www.themealdb.com/api/json/v1/1/search.php?f=a").then((res)=>res.json());

  return (
    <>
    
    

    <Navbar />

    <Suspense fallback={<p>loading....</p>}>

        <Card card={cardDetails}/>

    </Suspense>
    
      
    
    </>
  )
}

export default App