import React from 'react'
import { getInitials } from '../../utils/helper.js'

const ProfileInfo = ({ userInfo, onLogout }) => {
    const isLoggedIn = !!userInfo?.name;

    if (isLoggedIn) {
        return (
            <div className='flex items-center gap-3'>

                <div className="w-12 h-12 flex items-center justify-center rounded-full bg-slate-100 text-slate-950 font-medium">
                    {getInitials(userInfo.name)}
                </div>

                <div>
                    <p className='text-sm font-medium'>{userInfo.name}</p>
                    <button
                        className='text-sm text-slate-700 underline'
                        onClick={onLogout}
                    >
                        Logout
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className='flex items-center gap-3'>

            <div className="w-12 h-12 flex items-center justify-center rounded-full bg-gray-300 text-gray-600 font-medium text-lg">
                👤 
            </div>

            <div>
                <p className='text-sm font-medium'>Guest</p>
                <span className='text-sm text-slate-500'>
                    Please Login
                </span>
            </div>
        </div>
    );
}

export default ProfileInfo