import React from 'react'
import { womanData } from '../data/woman'


const Woman = () => {
    const firstFiveImages=womanData.slice(0,5);
         return (
           <>
           <div className='title'><h2>Women Wear</h2></div>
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

export default Woman
