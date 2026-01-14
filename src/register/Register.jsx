import React from 'react'
import { Link } from 'react-router-dom'

const Register = () => {
  return (
    <div className='text-center'>
      <form>
        <div className='text-2xl'>REGISTERATION</div>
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
      <div>
        <input
      className='border-2'
      type='password'
      placeholder='Confirm Password'
      required 
      />
      </div>
      <br />
      <button type='submit' className='border-2 w-20'><Link to='/Login'>Register</Link></button>
      </form>
    </div>
  )
}

export default Register
