import React, { useState } from 'react'
import TagInput from '../../components/Input/TagInput'
import axiosInstance from '../../utils/axiosInstance'
import { MdClose } from 'react-icons/md'

const AddEditNotes = ({ noteData, type, getAllNotes, onClose, showToastMessage }) => {

    const [title, setTitle] = useState(noteData?.title || "");
    const [content, setContent] = useState(noteData?.content || "");
    const [tags, setTags] = useState(noteData?.tags || []);

    const [error, setError] = useState(null)

    // Function to add a new note
    const addNewNote = async () => {
        try {
            const response = await axiosInstance.post('/notes', {
                title,
                content,
                tags,
            })
            if (response.data && response.data.note) {
                showToastMessage("Note Added Successfully");
                getAllNotes();
                onClose();
            }
        } catch (error) {
            if (
                error.response &&
                error.response.data &&
                error.response.data.message
            ) {
                setError(error.response.data.message);
            }
        }
    };

    // Function to edit an existing note
    const editNote = async () => {
        const noteId = noteData._id
        try {
            const response = await axiosInstance.put('/notes/' + noteId, {
                title,
                content,
                tags,
            })
            if (response.data && response.data.note) {
                showToastMessage("Note Updated Successfully");
                getAllNotes();
                onClose();
            }
        } catch (error) {
            if (
                error.response &&
                error.response.data &&
                error.response.data.message
            ) {
                setError(error.response.data.message);
            }
        }
    }

    const handleAddNote = () => {
        if (!title) {
            setError("Title is required")
            return;
        }

        if (!content) {
            setError("Content is required")
            return;
        }

        setError("");

        if (type === "edit") {
            editNote()
        } else {
            addNewNote()
        }
    }

    return (
        <div className='relative'>
            <button
                className='w-8 h-8 rounded-full flex items-center justify-center absolute -top-3 -right-3 bg-red-100 hover:bg-red-200 transition duration-150'
                onClick={onClose}
            >
                <MdClose className='text-xl text-red-500' />
            </button>

            <div className='flex flex-col gap-2'>
                <label className='text-xs font-medium text-gray-500'>TITLE</label>
                <input
                    type='text'
                    className='text-2xl font-semibold text-gray-800 outline-none border-b-2 border-gray-200 focus:border-blue-500 pb-2 transition duration-150'
                    placeholder='Go To Gym At 5'
                    value={title}
                    onChange={({ target }) => setTitle(target.value)}
                />
            </div>

            <div className='flex flex-col gap-2 mt-4'>
                <label className='text-xs font-medium text-gray-500'>CONTENT</label>
                <textarea
                    type='text'
                    className='text-base text-slate-700 outline-none bg-gray-50 p-4 rounded-lg border border-gray-200 focus:border-blue-500 resize-none transition duration-150'
                    placeholder='content here...'
                    rows={10}
                    value={content}
                    onChange={({ target }) => setContent(target.value)}
                />
            </div>

            <div className="mt-4">
                <label className='text-xs font-medium text-gray-500'>TAGS</label>

                <TagInput tags={tags} setTags={setTags} />
            </div>

            {error && <p className='text-red-600 text-xs font-medium pt-4'>{error}</p>}

            <button
                className='w-full py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition duration-200 shadow-md hover:shadow-lg mt-5'
                onClick={handleAddNote}
            >
                {type === 'edit' ? 'UPDATE NOTE' : 'ADD NOTE'}
            </button>
        </div>
    )
}

export default AddEditNotes