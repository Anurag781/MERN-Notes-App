import React, { useState } from 'react'
import Navbar from '../../components/Navbar/Navbar.jsx'
import PasswordInput from '../../components/input/PasswordInput.jsx'
import { validateEmail } from '../../utils/helper.js'
import { Link, useNavigate } from 'react-router-dom'
import axiosInstance from '../../utils/axiosInstance.js'

const Login = () => {

  const [email, setEmail] = useState("")
  const [password, setpassword] = useState("")
  const [error, setError] = useState(null)

  const navigate = useNavigate()

  const handlelogin = async (e) => {
    e.preventDefault();

    if (!validateEmail(email)) {
      setError("Invalid email format");
      return;
    }

    if (!password) {
      setError("Password is required");
      return;
    }

    setError("");

    //Login API call
    try {
      const response = await axiosInstance.post('/login', {
        email: email,
        password: password,
      });

      // Handle successful login response
      if (response.data && response.data.accessToken) {
        localStorage.setItem("token", response.data.accessToken);
        navigate('/dashboard');
      }
    } catch (error) {
      // Handle login error
      if (error.response && error.response.data && error.response.data.message) {
        setError(error.response.data.message);
      } else {
        setError('An unexpected error occurred. please try again')
      }
    }

  }

  return (
    <>
      <Navbar />
      <div className="min-h-[calc(100vh-64px)] flex items-center justify-center p-4">
        <div className='w-full max-w-md bg-white shadow-xl rounded-2xl p-8 sm:p-10'>
          <form onSubmit={handlelogin}>

            <h4 className='text-3xl font-bold text-gray-800 mb-8 text-center'>
              Welcome Back!
            </h4>

            <input
              type='text'
              placeholder='Email Address'
              className='w-full px-4 py-3 mb-4 text-base border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-150'
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <PasswordInput
              value={password}
              onChange={(e) => setpassword(e.target.value)}
              inputClassName='w-full px-4 py-3 mb-4 text-base border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-150'
            />

            {error && <p className='text-sm text-red-600 mb-4 font-medium'>{error}</p>}

            <button
              type='submit'
              className='w-full py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition duration-200 shadow-md hover:shadow-lg'
            >
              LOG IN
            </button>

            <p className='text-base text-center mt-6 text-gray-600'>
              Don't have an account?{" "}
              <Link to="/signup" className='font-bold text-blue-600 hover:text-blue-800 transition duration-150'>
                Sign Up
              </Link>
            </p>
          </form>
        </div>
      </div>
    </>
  )
}

export default Login