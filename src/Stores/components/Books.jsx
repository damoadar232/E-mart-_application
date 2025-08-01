import React from 'react'
import { booksData } from '../data/books'
import "../../App.css";

const Books = () => {
 const firstFiveImages=booksData.slice(0,5);
     return (
       <>
       <div className='title'><h2>Books</h2></div>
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

export default Books
