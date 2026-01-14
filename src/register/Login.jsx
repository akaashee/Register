import React from 'react'
import { Link } from 'react-router-dom'

const Login = () => {
  return (
    <div className='text-center'>
      <form>
        <div className='text-2xl'>LOGIN</div>
        <br />
        <div>
            <input 
            className='border-2'
            type='text'
            placeholder='Username'
            required
            />
        </div>
        <br />
        <div>
            <input 
            className='border-2'
            type='password'
            placeholder='Password'
            required
            />
        </div>
        <br />
        <button className='border-2 w-20'><Link to='/Home'>LOGIN</Link></button>
      </form>
    </div>
  )
}

export default Login
