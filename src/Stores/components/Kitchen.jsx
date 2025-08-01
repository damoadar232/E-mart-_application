import React from 'react'
import { kitchenData } from '../data/kitchen'
import "../../App.css"; 

const Kitchen = () => {
  const firstFiveImages=kitchenData.slice(0,5);
      return (
        <>
        <div className='title'><h2>Kitchen Accessories</h2></div>
        <div className='Prosection'>
         {
         firstFiveImages.map((item) => (
            <div key={item.id} className='ImgBox'>
              <img className='ProImage' src={item.image} />
            </div>
          ))}
          
          
        </div>
        </>)
}

export default Kitchen
