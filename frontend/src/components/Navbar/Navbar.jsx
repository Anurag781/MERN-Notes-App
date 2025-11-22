import React, { useState } from 'react'
import ProfileInfo from '../cards/ProfileInfo.jsx'
import SearchBar from '../SearchBar/SearchBar.jsx'
import { useNavigate } from 'react-router-dom'

const Navbar = ({ userInfo, onSearchNote, handleClearSearch }) => {

    const [searchQuery, setSearchQuery] = useState("")

    const navigate = useNavigate();

    const onLogout = () => {
        localStorage.clear()
        navigate('/login')
    }

    const handleSearch = () => {
        if (searchQuery.trim()) {
            onSearchNote(searchQuery.trim())
        }
    }

    const onClearSearch = () => {
        setSearchQuery("")
        handleClearSearch()
    }
    return (
        <div className='bg-white flex items-center justify-between px-6 md:px-12 py-3 border-b border-gray-200 shadow-md sticky top-0 z-30'>
            <h2 className='text-3xl font-bold text-blue-600'>Notes</h2>

            <SearchBar value={searchQuery}
                onChange={({ target }) => setSearchQuery(target.value)}
                handleSearch={handleSearch}
                onClearSearch={onClearSearch}
            />

            <ProfileInfo userInfo={userInfo} onLogout={onLogout} />
        </div>
    )
}

export default Navbar