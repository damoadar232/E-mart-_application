import React from 'react'
import { womanData } from '../data/woman'
import Navbar from '../components/Navbar'

const WomanPage = () => {
  return (
    <>
    <Navbar/>
    <div className='pageSection'>
        {
            womanData.map((item)=>(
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

export default WomanPage
