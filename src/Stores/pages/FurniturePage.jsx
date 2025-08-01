import React from 'react'
import { furnitureData } from '../data/furniture'
import Navbar from '../components/Navbar'

const FurniturePage = () => {
  return (
    <>
    <Navbar/>
    <div className='pageSection'>
        {
            furnitureData.map((item)=>(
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

export default FurniturePage
