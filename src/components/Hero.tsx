import React from 'react'
import GymMan from "public/GymMan.jpg"
import Image from 'next/image'
const HeroPage = () => {
  return (
  <div className='w-full h-screen relative'>
    <div className='absolute inset-0 -z-10'>
          <Image
    src={GymMan}
    fill
    alt='gumMan'
    style={{objectFit: 'cover'}}
    
    />
    </div>
    <div className='flex flex-col justify-center items-center h-full'>
        <h1 className='text-4xl font-bold text-white'>He ia a body Builder</h1>
    </div>
  </div>
  )
}

export default HeroPage