import React from 'react'
import { speakerData } from '../data/speaker'
import Navbar from '../components/Navbar'

const SpeakerPage = () => {
  return (
    <>
    <Navbar/>
    <div className='pageSection'>
        {
            speakerData.map((item)=>(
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

export default SpeakerPage
