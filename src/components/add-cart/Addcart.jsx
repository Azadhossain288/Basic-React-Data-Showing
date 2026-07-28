import React from 'react'

const Addcart = ({cart}) => {
  return (
    <div>

      <h3>Cart Items:{cart.length}</h3>
      {
       
       
          cart.map((item,index)=>{
           
          return(

               <div key={index} style={{margin: '10px 0', borderBottom: '1px solid #eee', paddingBottom: '5px'}}>

               <p><strong>item.strCategory</strong></p>
               <img src={item.strMealThumb} style={{width:'50px',height:'50px'}}></img>

            </div>


          )
           
          })

      }

    </div>
  )
}

export default Addcart