import React from 'react'
import moment from 'moment'
import { MdOutlinePushPin, MdCreate, MdDelete } from 'react-icons/md'

const NoteCard = ({
    title,
    date,
    content,
    tags,
    isPinned,
    onEdit,
    onDelete,
    onPinNote,
}) => {

    return (
        <div className='p-5 bg-white border border-slate-200 shadow-sm hover:shadow-md transition-all duration-200'>

            {/* Header */}
            <div className='flex items-center justify-between'>
                <div>
                    <h6 className='text-base font-semibold text-slate-800'>{title}</h6>
                    <span className='text-[11px] text-slate-500'>
                        {moment(date).format('Do MMM YYYY')}
                    </span>
                </div>

                <MdOutlinePushPin
                    className={`text-xl cursor-pointer ${
                        isPinned ? 'text-blue-600' : 'text-slate-300'
                    }`}
                    onClick={onPinNote}
                />
            </div>

            {/* Content */}
            <p className='text-sm text-slate-700 mt-3 leading-5'>
                {content?.slice(0, 80)}
            </p>

            {/* Footer */}
            <div className='flex items-center justify-between mt-3'>
                <div className="text-xs text-slate-500">
                    {tags.map((item) => `#${item} `)}
                </div>

                <div className="flex items-center gap-3">
                    <MdCreate
                        className='text-slate-500 hover:text-green-600 text-lg cursor-pointer'
                        onClick={onEdit}
                    />
                    <MdDelete
                        className='text-slate-500 hover:text-red-500 text-lg cursor-pointer'
                        onClick={onDelete}
                    />
                </div>
            </div>

        </div>
    )
}

export default NoteCard
