import React from 'react'
import { speakerData } from '../data/speaker';

const Speaker = () => {
  
    const firstFiveImages=speakerData.slice(0,5);
             return (
               <>
               <div className='title'><h2>Speakers</h2></div>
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

export default Speaker
