import React from 'react'
import { assets } from '../assets/assets'

const Contact = () => {
  return (
    <div>
      <div className='text-center text-2xl pt-10 text-gray-500'>
        <p>CONTACT <span className='text-gray-700 font-semibold'>US</span></p>
      </div>
      <div className='my-10 flex flex-col justify-center md:flex-row gap-10 mb-28 text-sm'>
        <img className='w-full md:max-w-[360px]' src={assets.contact_image} alt="" />
        <div className='flex flex-col justify-center items-start gap-5'>
          <p className='font-semibold text-lg text-gray-600'>OUR CLINIC</p>
          <div className='flex flex-col gap-3'>
            <div className='flex flex-row gap-1'>
              <img className='w-5 h-5' src={assets.marker} alt="" />
              <p className='text-gray-500'> Station Road, Patia, Bhubaneswar, Odisha, 751024 </p>
            </div>
            <div className='flex flex-row gap-1'>
              <img className='w-5 h-5' src={assets.call} alt="" />
              <p className='text-gray-500'>(+91) 8080703304</p>
            </div>
            <div className='flex flex-row gap-1'>
              <img className='w-5 h-5' src={assets.email} alt="" />
              <p className='text-gray-500'>doctorplus.0718@gmail.com</p>
            </div>
          </div>
          <p className='font-semibold text-lg text-gray-600'>Careers at DOCTORPLUS</p>
          <p className='text-gray-500'>Learn more about our teams and job openings.</p>
          <button className='text-black border border-primary rounded-full px-8 py-4 text-sm hover:bg-primary hover:text-white transition-all duration-500'>Explore Jobs </button>
        </div>
      </div>
    </div>
  )
}
export default Contact