import React from 'react'
import {menData} from '../data/men'
import "../../App.css"; 

const Men = () => {
     const firstFiveImages=menData.slice(0,5);
      return (
        <>
        <div className='title'><h2>Men Wear</h2></div>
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

export default Men
