import React, { useState } from 'react'
import {use} from 'react'
import Addcart from '../add-cart/Addcart';


const Card = ({card}) => {


    const [cart,setCart]=useState([])
    const data=use(card);

    const food=data.meals;

    console.log(food);

  const handleAddToCart=(foodItem)=>{

      const newCard=[...cart,foodItem];
      setCart(newCard);

  };


  return (

    
    <div className='mainContainer'>

       <div className='card-container'>
        
        
       

        {food.map((fd)=>{
           
          return (
          
          <div className='single-card' key={fd.idMeal}>
              
          <p>Catagory: {fd.strCategory}</p>
          <img src={fd.strMealThumb} className='content'></img>
          
          <div>

            <button onClick={()=>handleAddToCart(fd)}>Add to cart</button>
          </div>

          </div>
         
          )

        })}
        
        
   </div>

   <div className='add-cart'>
      
       <Addcart cart={cart} />

   </div>

  

    </div>


    
  )
}

export default Card