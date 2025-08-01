import React from 'react'
import { fridgeData } from '../data/fridge'
import Navbar from '../components/Navbar'

const FridgePage = () => {
  return (
    <>
    <Navbar/>
    <div className='pageSection'>
        {
            fridgeData.map((item)=>(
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

export default FridgePage
