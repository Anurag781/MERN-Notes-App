import React from 'react'
import { MdSearch, MdClose } from 'react-icons/md'

const SearchBar = ({ value, onChange, handleSearch, onClearSearch }) => {

    return (
       
        <div className='w-full max-w-sm flex items-center bg-gray-100 rounded-xl px-4 py-2 shadow-inner hover:shadow-md transition duration-200'>
            
            <input
                type='text'
                placeholder='Search notes'
                className='w-full text-sm bg-transparent outline-none text-gray-800 placeholder-gray-500 py-1 mr-2'
                value={value}
                onChange={onChange}
            />

            {value && (
                <MdClose 
                    className='w-5 h-5 text-gray-500 cursor-pointer hover:text-red-500 mr-2 transition duration-150'
                    onClick={onClearSearch}
                />
            )}
        
            <MdSearch
                className='w-5 h-5 text-gray-500 cursor-pointer hover:text-blue-600' 
                onClick={handleSearch}
            />

        </div>
    )
}

export default SearchBar