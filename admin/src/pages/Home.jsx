import React, { useContext, useEffect } from 'react'
import { DoctorContext } from '../context/DoctorContext'
import { assets } from '../assets/assets'

const Home = () => {
  const { dToken, profileData, getProfileData } = useContext(DoctorContext)

  const getTimeBasedGreeting = () => {
    const hour = new Date().getHours()
    if (hour < 12) return "☀️Good Morning"
    if (hour < 18) return "🌤️Good Afternoon"
    return "🌙Good Evening"
  }
  const greeting = getTimeBasedGreeting()

  useEffect(() => {
    if (dToken) {
      getProfileData()
    }
  }, [dToken])

  return profileData && dToken ? (
    <div>
      <div className='flex flex-col gap-4 m-5'>
        <div className='flex items-center justify-center'>
          <img className='bg-blue-200 w-full sm:max-w-64 rounded-lg' src={profileData.image} alt="" />
        </div>
        <div className='flex items-center justify-center'>
          <p className='flex items-center  text-3xl font-medium text-black'>{greeting}, {profileData.name} </p>
        </div>
      </div>
      <div className='flex flex-col gap-4 m-5'>
        <div className='flex items-center justify-center'>
          <p className='flex items-center gap-2 text-2xl font-medium text-blue-500'>👋 Welcome back Doctor. Your dashboard is ready & hope you're having a great start to your day.</p>
        </div>
        <div className='flex items-center justify-center'>
          <p className='flex items-center gap-2 text-2xl font-medium text-blue-500'>Let’s take a look at your schedule for today.</p>
        </div>
      </div>
    </div>
  ) : (<div>
    <div className='flex flex-col gap-4 m-5'>
      <div className='flex items-center justify-center'>
        <img className='w-full sm:max-w-64' src={assets.robot} alt="" />
      </div>
      <div className='flex items-center justify-center'>
        <p className='flex items-center  text-3xl font-medium text-black'>{greeting}, Admin!</p>
      </div>
    </div>
    <div className='flex flex-col gap-4 m-5'>
      <div className='flex items-center justify-center'>
        <p className='flex items-center gap-2 text-2xl font-medium text-blue-500'>👋 Welcome back. We hope your day’s off to a great start.</p>
      </div>
      <div className='flex items-center justify-center'>
        <p className='flex items-center gap-2 text-2xl font-medium text-blue-500'>Check your dashboard to manage appointments, doctors, and more for today.</p>
      </div>
    </div>
  </div>)
}

export default Home
