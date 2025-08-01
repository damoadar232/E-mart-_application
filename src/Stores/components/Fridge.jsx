import React from 'react'
import { fridgeData } from '../data/fridge';
import "../../App.css"; 

const Fridge = () => {
 const firstFiveImages=fridgeData.slice(0,5);
          return (
            <>
            <div className='title'><h2>Fridges</h2></div>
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

export default Fridge
