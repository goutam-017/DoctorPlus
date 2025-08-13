import React from 'react'
import { assets } from '../assets/assets'

const HowitWorks = () => {
    return (
        <div className='flex flex-col items-center gap-4 py-10 text-gray-800'>
            <h2 className='text-3xl font-medium'>How It Works!</h2>
            <p className='sm:w-1/3 text-center text-sm'>
                Discover, book, and experience personalized healthcare effortlessly with our user-friendly Doctor Appointment Website.
            </p>
            <div className='md:flex sm:justify-center items-center gap-4 pt-5 w-full grid grid-cols-auto gap-y-6 px-3 sm:px-0'>
                <div className='text-center'>
                    <div className='flex flex-row gap-2 justify-center items-center '>
                        <span className='justify-center text-xl font-bold bg-blue-100 rounded-lg w-16 h-16 flex items-center shadow-lg'>1st</span>
                        <img className='bg-blue-100 rounded-lg w-16 h-16 flex items-center justify-center shadow-lg' src={assets.doctor} alt="" />
                    </div>
                    <h3 className='text-xl font-semibold py-2'>Find a Doctor</h3>
                    <p className='text-gray-800'>Discover skilled doctors based on specialization.</p>
                </div>
                <div className='text-center'>
                    <div className='flex flex-row gap-2 justify-center items-center '>
                        <span className='justify-center text-xl font-bold bg-blue-100 rounded-lg w-16 h-16 flex items-center shadow-lg'>2nd</span>
                        <img className='bg-blue-100 rounded-lg w-16 h-16 flex items-center justify-center shadow-lg' src={assets.appointment} alt="" />
                    </div>
                    <h3 className='text-xl font-semibold py-2'>Book an Appointment</h3>
                    <p className='text-gray-800'>Effortlessly book appointments at your convenience.</p>
                </div>
                <div className='text-center'>
                    <div className='flex flex-row gap-2 justify-center items-center '>
                        <span className='justify-center text-xl font-bold bg-blue-100 rounded-lg w-16 h-16 flex items-center shadow-lg'>3rd</span>
                        <img className='bg-blue-100 rounded-lg w-16 h-16 flex items-center justify-center shadow-lg' src={assets.toolkit} alt="" />
                    </div>
                    <h3 className='text-xl font-semibold py-2'>Get Services</h3>
                    <p className='text-gray-800'>Receive personalized healthcare services tailored to your needs.</p>
                </div>
            </div>
        </div>
    )
}

export default HowitWorks