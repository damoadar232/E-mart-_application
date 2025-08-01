import React from 'react'
import { furnitureData } from '../data/furniture'
import "../../App.css"; 

const Furniture = () => {
const firstFiveImages=furnitureData.slice(0,5);
  return (
    <>
    <div className='title'><h2>Home Furniture</h2></div>
    <div className='Prosection'>
     {
     firstFiveImages.map((item) => (
        <div key={item.id} className='ImgBox'>
          <img className='ProImage' src={item.image} />
        </div>
      ))}
      
      
    </div>
    </>
  );
  
}

export default Furniture
