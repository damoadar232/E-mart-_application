import React from 'react'
import { tvData } from '../data/tv';

const Tv = () => {
  const firstFiveImages=tvData.slice(0,5);
           return (
             <>
             <div className='title'><h2>Tv</h2></div>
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

export default Tv


