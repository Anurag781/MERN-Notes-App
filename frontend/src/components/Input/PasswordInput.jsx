import React, { useState } from 'react'
import { FaRegEye, FaRegEyeSlash } from 'react-icons/fa';

const PasswordInput = ({ value, onChange, placeholder }) => {

    const [isShowPassword, setIsShowPassword] = useState(false);

    const toggleShowPassword = () => {
        setIsShowPassword(!isShowPassword);
    }

    return (
        <div className='flex items-center w-full px-4 py-3 text-base border border-gray-300 rounded-lg focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-blue-500 transition duration-150 mb-4'>
            <input
                value={value}
                onChange={onChange}
                type={isShowPassword ? "text" : "password"} 
                placeholder={placeholder || "Password"}
                className='w-full bg-transparent text-gray-700 placeholder-gray-500 outline-none'
            />

            {!isShowPassword ? ( 
                <FaRegEye
                    size={20}
                    className="text-blue-500 hover:text-blue-700 cursor-pointer transition duration-150 ml-2"
                    onClick={toggleShowPassword}
                />
            ) : ( 
                <FaRegEyeSlash
                    size={20}
                    className="text-gray-500 hover:text-gray-700 cursor-pointer transition duration-150 ml-2"
                    onClick={toggleShowPassword} 
                />
            )}
        </div>
    )
}

export default PasswordInput