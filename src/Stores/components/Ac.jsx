import React from 'react'
import {acData } from '../data/ac'
import "../../App.css";


const Ac = () => {
   const firstFiveImages=acData.slice(0,5);
    return (
      <>
      <div className='title'><h2>Ac</h2></div>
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

export default Ac
