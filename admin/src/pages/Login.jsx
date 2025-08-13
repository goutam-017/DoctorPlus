import axios from 'axios'
import React, { useContext, useState } from 'react'
import { DoctorContext } from '../context/DoctorContext'
import { AdminContext } from '../context/AdminContext'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'
import { assets } from '../assets/assets'

const Login = () => {

  const [state, setState] = useState('Admin')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const navigate = useNavigate()

  const { setDToken } = useContext(DoctorContext)
  const { setAToken, backendUrl } = useContext(AdminContext)

  const onSubmitHandler = async (event) => {
    event.preventDefault();

    if (state === 'Admin') {

      const { data } = await axios.post(backendUrl + '/api/admin/login', { email, password })
      if (data.success) {
        localStorage.setItem('aToken', data.token)
        setAToken(data.token)
        navigate('/')
      } else {
        toast.error(data.message)
      }

    } else {
      const { data } = await axios.post(backendUrl + '/api/doctor/login', { email, password })
      if (data.success) {
        localStorage.setItem('dToken', data.token)
        setDToken(data.token)
        navigate('/')
      } else {
        toast.error(data.message)
      }
    }
  }
  return (
    <form onSubmit={onSubmitHandler} className='min-h-[80vh] flex items-center'>
      <div className='flex flex-col gap-3 m-auto items-center p-8 min-w-[340px] sm:min-w-96 border rounded-xl text-[#5E5E5E] text-sm shadow-lg'>
        <p className='text-2xl font-semibold m-auto'><span className='text-primary'>{state}</span> Login</p>
        <div className='mb-1 flex items-center gap-3 w-full px-5 py-2.5 rounded-full bg-blue-50'>
          <img src={assets.mail_icon} alt="" />
          <input onChange={(e) => setEmail(e.target.value)} value={email} className='bg-transparent outline-none w-full' type="email" placeholder='Email' required />
        </div>
        <div className='mb-1 flex items-center gap-3 w-full px-5 py-2.5 rounded-full bg-blue-50'>
          <img src={assets.lock_icon} alt="" />
          <input onChange={(e) => setPassword(e.target.value)} value={password} className='bg-transparent outline-none w-full' type="password" placeholder='Password' required />
        </div>
        <button className='bg-primary text-white w-full py-2 rounded-full text-base'>Login</button>
        {
          state === 'Admin'
            ? <p>Doctor Login? <span onClick={() => setState('Doctor')} className='text-primary underline cursor-pointer'>Click here</span></p>
            : <p>Admin Login? <span onClick={() => setState('Admin')} className='text-primary underline cursor-pointer'>Click here</span></p>
        }
      </div>
    </form>
  )
}
export default Login