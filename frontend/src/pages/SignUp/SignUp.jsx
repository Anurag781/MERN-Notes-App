import React, { useState } from 'react'
import Navbar from '../../components/Navbar/Navbar.jsx'
import PasswordInput from '../../components/input/PasswordInput'
import { validateEmail } from '../../utils/helper'
import axiosInstance from '../../utils/axiosInstance.js'
import { Link, useNavigate } from 'react-router-dom'

const Signup = () => {

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setpassword] = useState("")
  const [error, setError] = useState(null)

  const navigate = useNavigate();

  const handleSignUp = async (e) => {
    e.preventDefault();

    if (!name) {
      setError("Name is required");
      return; // Added missing return here for early exit
    }

    // validation logic
    if (!email) {
      setError("Email is required");
      return;
    }
    if (!validateEmail(email)) {
      setError("Invalid email format");
      return;
    }

    if (!password) {
      setError("Password is required");
      return;
    }

    setError("");

    // SignUp API call
    try {
      const response = await axiosInstance.post('/create-account', {
        name: name,
        email: email,
        password: password,
      });

      // Handle successful registration
      if (response.data && response.data.error) {
        setError(response.data.message)
        return
      }

      if (response.data && response.data.accessToken) {
        localStorage.setItem('token', response.data.accessToken)
        navigate('/dashboard')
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
      {/* Main container styling, centered and full height */}
      <div className="min-h-[calc(100vh-64px)] flex items-center justify-center p-4">
        {/* Updated Card/Form Styling */}
        <div className='w-full max-w-md bg-white shadow-xl rounded-2xl p-8 sm:p-10'>
          <form onSubmit={handleSignUp}>

            <h4 className='text-3xl font-bold text-gray-800 mb-8 text-center'>
              Create Account
            </h4>

            {/* Name Input Field Styling */}
            <input
              type='text'
              placeholder='Full Name'
              className='w-full px-4 py-3 mb-4 text-base border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-150'
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            {/* Email Input Field Styling */}
            <input
              type='text'
              placeholder='Email Address'
              className='w-full px-4 py-3 mb-4 text-base border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-150'
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            {/* Password Input Component (Already styled in the previous step) */}
            <PasswordInput
              value={password}
              onChange={(e) => setpassword(e.target.value)}
            />

            {/* Error Message Styling */}
            {error && <p className='text-sm text-red-600 mb-4 font-medium'>{error}</p>}

            {/* Button Styling */}
            <button
              type='submit'
              className='w-full py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition duration-200 shadow-md hover:shadow-lg'
            >
              CREATE ACCOUNT
            </button>

            {/* "Login" Link Styling */}
            <p className='text-base text-center mt-6 text-gray-600'>
              Already have an account?{" "}
              <Link to="/login" className='font-bold text-blue-600 hover:text-blue-800 transition duration-150'>
                Login
              </Link>
            </p>

          </form>
        </div>
      </div>
    </>
  )
}

export default Signup