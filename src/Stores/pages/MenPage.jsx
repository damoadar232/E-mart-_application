import React from 'react'
import { menData } from '../data/men'
import Navbar from '../components/Navbar'

const MenPage = () => {
  return (
    <>
    <Navbar/>
    <div className='pageSection'>
        {
            menData.map((item)=>(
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

export default MenPage
