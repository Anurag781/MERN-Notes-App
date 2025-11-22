import React, { useEffect } from 'react'
import { LuCheck } from 'react-icons/lu'
import { MdDeleteOutline } from 'react-icons/md'

const Toast = ({ isShown, message, type, onClose }) => {

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      onClose();
    }, 3000);
    return () => {
      clearTimeout(timeoutId);
    }
  }, [onClose]);

  return (

    <div
      className={`fixed top-20 right-4 z-50 transition-all duration-300 ease-in-out ${
        isShown ? "opacity-100 translate-x-0" : "opacity-0 translate-x-full" 
        }`}
    >
      <div 
        className={`min-w-64 max-w-sm bg-white border border-slate-200 rounded-lg shadow-xl overflow-hidden relative
          after:w-2 after:h-full after:absolute after:left-0 after:top-0 after:rounded-l-lg ${
            type === "delete" ? "after:bg-red-600" : "after:bg-green-600"
          }`}
      >
        <div className="flex items-center gap-4 py-3 px-5">
          <div 
            className={`w-12 h-12 flex items-center justify-center rounded-full shrink-0 ${
              type === "delete" ? "bg-red-100" : "bg-green-100"
              }`}
          >
            {type === 'delete' ? (
              <MdDeleteOutline className='text-2xl text-red-600' />
            ) : (
              <LuCheck className='text-2xl text-green-600' />
            )}
          </div>

          <p className="text-base font-medium text-slate-700 break-words flex-grow">
            {message}
          </p>

          <button 
            onClick={onClose} 
            className='text-slate-400 hover:text-slate-600 transition-colors p-1 flex-shrink-0'
            aria-label="Close notification"
          >
            &times;
          </button>
        </div>
      </div>
    </div>
  )
}

export default Toast