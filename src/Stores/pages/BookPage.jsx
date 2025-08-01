import React from 'react'
import { booksData } from '../data/books'
import Navbar from '../components/Navbar'

const BookPage = () => {
  return (
    <>
    <Navbar/>
    <div className='pageSection'>
        {
            booksData.map((item)=>(
                <div>
                <div key={item.id} className='pageimg'>
                    <img src={item.image}  />
                </div>

                <div className='proModel'>
                    {item.company} {item.model}
                </div>

                </div>
            ))
        }
    </div>
    </>
  )
}

export default BookPage
