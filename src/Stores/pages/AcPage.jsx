import React from 'react'
import { acData } from '../data/ac'
import Navbar from '../components/Navbar'

const AcPage = () => {
  return (
    <>
        <Navbar/>
        <div className='pageSection'>
            {
                acData.map((item)=>(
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

export default AcPage
