import React from 'react'
import { Button } from "./ui/button"

const Hero = () => {
  return (
    <div className='w-full mx-auto flex flex-col items-center'>
      <h2 className='text-center mt-12 text-orange-500 max-[200px] mx-auto text-3xl font-bold'>Welcome to our website :)</h2>
      <h1 className='mt-12 text-4xl font-bold max-[200px]'>Search , Apply & {""}<span className='text-yellow-600'>Get the right job for yourself</span></h1>
      <p className='mt-5'>
        Explore thousands of job opportunities, connect with top companies,
        and take the next step towards your dream career.</p>
      <div className='w-[400px] mx-auto mt-6 flex items-center '>
        <input type="text" placeholder='Search your jobs' className='w-[70%] border-2 border-black rounded-l-full text-center py-2' />
        <Button className="border-1 rounded-r-full py-[22px] hover:bg-orange-700 bg-orange-600 text-white">Search</Button>
      </div>
    </div>
  )
}

export default Hero
