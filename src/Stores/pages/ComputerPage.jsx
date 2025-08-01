import React from 'react'
import { computerData } from '../data/computers'
import Navbar from '../components/Navbar'

const ComputerPage = () => {
  return (
    <>
    <Navbar/>
    <div className='pageSection'>
        {
            computerData.map((item)=>(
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

export default ComputerPage
