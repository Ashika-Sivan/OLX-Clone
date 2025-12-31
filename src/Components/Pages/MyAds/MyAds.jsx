import React, { useContext } from 'react'
import { userContext } from '../../../userContext'
import myAds from '../../../assets/myAds.webp'
import './myAds.css'



const MyAds = () => {
  const user=useContext(userContext)

  if(!user){
    return (
      <div className='myads-container'>
        <h2>Please Login to see your Adds</h2>
      </div>
    )
  }

  return (
    <div className='myads-container'>
      <img src={myAds} alt="no ads" className='myads-image' />
      <h2>you haven't listed anything yet</h2>
      <p>Let go of what you don't use anymore</p>

      <button className='start-selling-btn'>
        start selling
      </button>
      
    </div>
  )
}

export default MyAds
