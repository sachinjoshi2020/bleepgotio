import { useState, useEffect, useContext } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import formSvg from '../assets/images/formweb.webp'
import googleIcon from '../assets/images/googleicon.svg'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

import Usercontext from '../hooks/Usercontext'

// import the  react-router-do

gsap.registerPlugin(ScrollTrigger)

const Signup = () => {
  const navigate = useNavigate()

  const {setUser} = useContext(Usercontext)

  const [formdata, setFormData] = useState({
    firstname: '',
    lastname: '',
    email: '',
    password: ''
  })

  const handleChange = e => {
    setFormData({
      ...formdata,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async e => {
    e.preventDefault()

    const newUser = {
      fullname: {
        firstname: formdata.firstname,
        lastname: formdata.lastname
      },
      email: formdata.email,
      password: formdata.password
    }

    const response = await axios.post(
      `${import.meta.env.VITE_BASEURI}/users/register`,
      newUser
    )

    if (response.status === 201) {
      setUser({
        fullname : newUser.fullname,
        email : newUser.email
      })
      navigate('/dashboard')
    }
  }

  useEffect(() => {
    // Scroll-triggered animations

    gsap.fromTo(
      '.animate-heading',
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        delay: 0.3,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.animate-heading',
          start: 'top 80%',
          end: 'top 30%',
          scrub: 1
        }
      }
    )

    gsap.fromTo(
      '.animate-subheading',
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        delay: 0.5,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.animate-subheading',
          start: 'top 80%',
          end: 'top 30%',
          scrub: 1
        }
      }
    )

    gsap.fromTo(
      '.animate-form',
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        delay: 0.7,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.animate-form',
          start: 'top 80%',
          end: 'top 30%',
          scrub: 1
        }
      }
    )

    gsap.fromTo(
      '.animate-background',
      { scale: 1.1, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        duration: 1.5,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.animate-background',
          start: 'top 100%',
          end: 'top 30%',
          scrub: 1
        }
      }
    )
  }, [])

  return (
    <section className='flex justify-between items-center w-screen h-screen bg-green-100 '>
      {/* Left side of the form */}
      <div className='w-[650px] flex flex-col gap-1 justify-center items-center'>
        <h1 className='font-semibold text-2xl animate-heading mt-5'>
          Welcome To BleepGot
        </h1>
        <small className='animate-subheading'>Find new Ideas To Try</small>

        <form
          onSubmit={handleSubmit}
          className='flex flex-col gap-5 items-center animate-form'
        >
          <div className='flex flex-col'>
            <label htmlFor='username'>First Name</label>
            <input
              className='w-64 h-10 px-4 mt-2 border rounded-lg'
              type='text'
              name='firstname'
              placeholder='First Name'
              onChange={handleChange}
              value={formdata.firstname}
            />
          </div>
          <div className='flex flex-col'>
            <label htmlFor='username'>Last Name</label>
            <input
              className='w-64 h-10 px-4 mt-2 border rounded-lg'
              type='text'
              name='lastname'
              placeholder='Last Name'
              onChange={handleChange}
              value={formdata.lastname}
            />
          </div>
          <div className='flex flex-col'>
            <label htmlFor='email'>Email</label>
            <input
              className='w-64 h-10 px-4 mt-2 border rounded-lg'
              type='email'
              name='email'
              placeholder='Email'
              onChange={handleChange}
              value={formdata.email}
            />
          </div>

          <div className='flex flex-col'>
            <label htmlFor='password'>Password</label>
            <input
              className='w-64 h-10 px-4 mt-2 border rounded-lg'
              type='password'
              name='password'
              placeholder='Password'
              onChange={handleChange}
              value={formdata.password}
            />
          </div>

          <button className='px-9 py-4 w-52 bg-red-700 text-white rounded-full hover:bg-red-800'>
            Continue
          </button>

          <small>
            <b>OR</b>
          </small>                                 

          <button className='px-9 py-2 gap-5 items-center border border-gray-700 rounded-full flex hover:bg-slate-100'>
            <img src={googleIcon} alt='Google' className='w-4' />
            continue with google
          </button>

          <p className='text-center w-96 text-sm opacity-50'>
            By continuing, you agree to BleepGOT's Terms of Service and
            acknowledge that you have read our Privacy Policy and Notice at
            Collection.
          </p>
        </form>
      </div>

      {/* Right side with background image */}
      <div className='w-[48.8%] h-full relative'>
        <img
          src={formSvg}
          className='absolute w-full h-full object-cover animate-background'
          alt='Background'
        />

        <div className='w-full h-full absolute bg-gray-800 opacity-80 flex justify-center items-center'>
          <h1 className='text-white font-bold text-7xl tracking-wide leading-snug'>
            Sign Up To <br /> Get Your <br /> Idea
          </h1>
        </div>
      </div>
    </section>
  )
}

export default Signup
