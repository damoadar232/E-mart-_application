import React from 'react'
import { kitchenData } from '../data/kitchen'
import Navbar from '../components/Navbar'

const Kitchen = () => {
  return (
    <>
    <Navbar/>
    <div className='pageSection'>
        {
            kitchenData.map((item)=>(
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

export default Kitchen
