import React from 'react';
import { mobileData } from '../data/mobiles';
import "../../App.css";

const Mobile = () => {
 
    const firstFiveImages=mobileData.slice(0,5);

  return (
   <>
   <div className='title'><h2>Mobiles</h2></div>
    <div className='Prosection'> 
      {firstFiveImages.map((item) => (
        <div key={item.id} className='ImgBox'>
          <img className='ProImage' src={item.image}   />
        
        </div>
      ))}
    </div>
   </>
  );
};

export default Mobile;
