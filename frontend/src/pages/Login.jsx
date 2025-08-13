import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../context/AppContext'
import axios from 'axios'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'
import { assets } from '../assets/assets'

const Login = () => {
  const { backendUrl, token, setToken } = useContext(AppContext)
  const navigate = useNavigate()

  const [state, setState] = useState('Sign Up')

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const onSubmitHandler = async (event) => {
    event.preventDefault();

    if (state === 'Sign Up') {

      const { data } = await axios.post(backendUrl + '/api/user/register', { name, email, password })

      if (data.success) {
        localStorage.setItem('token', data.token)
        setToken(data.token)
        navigate('/my-profile')
        toast.success('Account Create Successfully, Please fillup your general Information Here.')
      } else {
        toast.error(data.message)
      }
    } else {
      const { data } = await axios.post(backendUrl + '/api/user/login', { email, password })

      if (data.success) {
        localStorage.setItem('token', data.token)
        setToken(data.token)
        toast.success('Login Successfully')
      } else {
        toast.error(data.message)
      }
    }
  }

  useEffect(() => {
    if (token) {
      navigate('/')
    }
  }, [token])

  return (
    <form onSubmit={onSubmitHandler} className='min-h-[80vh] flex items-center'>
      <div className='flex flex-col gap-2 m-auto items-center p-8 min-w-[340px] sm:min-w-96 border rounded-xl text-zinc-600 text-sm shadow-lg'>
        <p className='text-2xl text-primary font-semibold'>{state === 'Sign Up' ? 'Create Account' : 'Login'}</p>
        <p>Please {state === 'Sign Up' ? 'sign up' : 'log in'} to book appointment</p>
        {
          state === "Sign Up" && <div className='mb-1 flex items-center gap-3 w-full px-5 py-2.5 rounded-full bg-blue-50'>
            <img src={assets.person_icon} alt="" />
            <input className='bg-transparent outline-none w-full' type="text" placeholder='Full Name' onChange={(e) => setName(e.target.value)} value={name} required />
          </div>
        }
        <div className='mb-1 flex items-center gap-3 w-full px-5 py-2.5 rounded-full bg-blue-50'>
          <img src={assets.mail_icon} alt="" />
          <input onChange={(e) => setEmail(e.target.value)} value={email} className='bg-transparent outline-none w-full' type="email" placeholder='Email' required />
        </div>
        <div className='mb-1 flex items-center gap-3 w-full px-5 py-2.5 rounded-full bg-blue-50'>
          <img src={assets.lock_icon} alt="" />
          <input onChange={(e) => setPassword(e.target.value)} value={password} className='bg-transparent outline-none w-full' type="password" placeholder='Password' required />
        </div>
        {
          state === 'Sign Up'
            ? ''
            : <p className='text-primary cursor-pointer underline'>Forgot Password?</p>
        }

        <button type='submit' className='bg-primary text-white w-full py-2 my-2 rounded-full text-base'>{state === 'Sign Up' ? 'Create account' : 'Login'}</button>
        {
          state === 'Sign Up'
            ? <p>Already have an account? <span onClick={() => setState('Login')} className='text-primary underline cursor-pointer'>Login here</span></p>
            : <p>Create an new account? <span onClick={() => setState('Sign Up')} className='text-primary underline cursor-pointer'>Click here</span></p>
        }
      </div>
    </form>
  )
}

export default Login