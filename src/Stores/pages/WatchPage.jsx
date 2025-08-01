import React from 'react'
import { watchData } from '../data/watch'
import Navbar from '../components/Navbar'

const WatchPage = () => {
  return (
    <>
    <Navbar/>
    <div className='pageSection'>
        {
            watchData.map((item)=>(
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

export default WatchPage
