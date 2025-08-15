import Link from 'next/link'
import React from 'react'

const Login = () => {
  return <>
    <section className='flex my-24 w-[400px] px-11 mx-auto flex-col justify-center shadow-lg rounded-3xl'>
    <div>
        <h1 className='text-[26px] font-semibold text-secondary'>Login</h1>
        <p className='text-lg text-secondary'>Please login to book appointment</p>
    </div>
    <form action="" className='w-full mt-6'>
 
    <div className='flex flex-col items-start gap-2'>

          <label className='text-secondary' htmlFor="email">Email</label>
        <input className='border py-1 px-3 w-full border-[#DADADA] rounded mb-[11px]' type="email" name="email" id="email" />
        </div>
            <div className='flex flex-col items-start gap-2'>

          <label className='text-secondary' htmlFor="password">Password</label>
        <input className='border py-1 px-3 w-full border-[#DADADA] rounded mb-[11px]' type="password" name="password" id="password" />
        </div>

        <button className='w-full text-lg font-medium text-white rounded-md bg-primary mt-[21px] py-1 transition-all hover:scale-90' type='submit'>Login</button>
<div className='flex items-center gap-1 mb-12 mt-9'>    Don't have an account? <Link href={"/Register"} className='underline transition-all hover:text-secondary text-primary'>Click here</Link>
</div>
    </form>
  </section>
  </>
}

export default Login
