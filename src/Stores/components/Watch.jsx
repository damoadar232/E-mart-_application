import React from 'react'
import { watchData } from '../data/watch'
const Watch = () => {
   const firstFiveImages=watchData.slice(0,5);
            return (
              <>
              <div className='title'><h2>Watch</h2></div>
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

export default Watch
