import React from 'react'
import { tvData } from '../data/tv'
import Navbar from '../components/Navbar'

const Tvpage = () => {
  return (
    <>
    <Navbar/>
    <div className='pageSection'>
        {
            tvData.map((item)=>(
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

export default Tvpage
