import React, { useState } from 'react'
import { MdAdd, MdClose } from 'react-icons/md'

const TagInput = ({ tags, setTags }) => {
    const [inputValue, setInputValue] = useState("")

    const handleInputChange = (e) => {
        setInputValue(e.target.value);
    };

    const addNewTag = () => {
        if (inputValue.trim() !== "") {
            setTags([...tags, inputValue.trim()])
            setInputValue("");
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === "Enter") {
            addNewTag();
        }
    };

    const handleRemoveTag = (tagToRemove) => {
        setTags(tags.filter((tag) => tag !== tagToRemove));
    };

    return (
        <div>
            {tags?.length > 0 && (
                <div className="flex items-center gap-2 flex-wrap mb-2">
                    {tags.map((tag, index) => (
                        <span
                            key={index}
                            className='flex items-center gap-1.5 text-xs text-gray-700 bg-white border border-gray-300 px-3 py-1 rounded-lg font-medium'
                        >
                            #{tag} 

                            <button
                                onClick={() => handleRemoveTag(tag)}
                                className="text-gray-500 hover:text-red-500 transition-colors"
                            >
                                <MdClose className='w-3 h-3' />
                            </button>
                        </span>
                    ))}
                </div>
            )}

            <div className='flex items-center gap-2'>
                <input
                    type="text"
                    value={inputValue}
                    className='text-sm bg-white border border-gray-300 px-3 py-2 rounded-lg outline-none focus:border-blue-500 w-full'
                    placeholder='Add tags'
                    onChange={handleInputChange}
                    onKeyDown={handleKeyDown}
                />

                <button
                    className='w-9 h-9 flex items-center justify-center rounded-lg border border-blue-600 bg-white hover:bg-blue-50 transition-colors duration-200 flex-shrink-0'
                    onClick={() => { addNewTag(); }}
                >
                    <MdAdd className='text-xl text-blue-600 hover:text-blue-700' />
                </button>
            </div>
        </div>
    )
}

export default TagInput