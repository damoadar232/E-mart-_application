import React from 'react'
import {computerData} from '../data/computers'
import "../../App.css";

const Computers = () => {
    const firstFiveImages=computerData.slice(0,5);
  return (
    <>
    <div className='title'><h2>Computers</h2></div>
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

export default Computers
