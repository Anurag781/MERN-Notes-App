import React, { useState, useEffect } from 'react'
import Navbar from '../../components/Navbar/Navbar.jsx'
import NoteCard from '../../components/cards/NoteCard.jsx'
import AddEditNotes from '../../pages/Home/AddEditNotes.jsx'
import axiosInstance from '../../utils/axiosInstance.js'
import { MdAdd } from 'react-icons/md'
import Modal from 'react-modal'
import { useNavigate } from 'react-router-dom'
import Toast from '../../components/ToastMessage/Toast.jsx'
import EmptyCard from '../../components/EmptyCard/EmptyCard.jsx'
import AddNotesImg from '../../assets/images/add-notes.png'
import NoDataImg from '../../assets/images/no-data-icon.webp'

Modal.setAppElement('#root');

const Home = () => {

  const [openAddEditModal, setOpenAddEditModal] = useState({
    isShown: false,
    type: "add",
    data: null,
  });

  const [showToastMsg, setShowToastMsg] = useState({
    isShown: false,
    message: "",
    type: "add",
  });

  const [notesToDisplay, setNotesToDisplay] = useState([]);
  const [userInfo, setUserInfo] = useState(null);

  const [isSearch, setIsSearch] = useState(false);

  const navigate = useNavigate();

  const handleEdit = (noteDetails) => {
    setOpenAddEditModal({ isShown: true, data: noteDetails, type: 'edit' });
  };

  const showToastMessage = (message, type) => {
    setShowToastMsg({
      isShown: true,
      message,
      type,
    });
  };

  const handleCloseToast = () => {
    setShowToastMsg({
      isShown: false,
      message: "",
    });
  };

  // Get User Info
  const getUserInfo = async () => {
    try {
      const response = await axiosInstance.get('/get-user');
      if (response.data && response.data.user) {
        setUserInfo(response.data.user);
      }
    } catch (error) {
      if (error.response.status === 401) {
        localStorage.clear();
        navigate('/login');
      }
    }
  };

  // Get all notes
  const getAllNotes = async () => {
    try {
      const response = await axiosInstance.get('/notes');
      if (response.data && response.data.notes) {
        setNotesToDisplay(response.data.notes);
      }
    } catch (error) {
      console.log(error, 'an unexpected error occurred. please try again. ');
    }
  }

  // Delete Note
  const deleteNote = async (data) => {
    const noteId = data._id
    try {
      const response = await axiosInstance.delete('/notes/' + noteId);

      if (response.data && !response.data.error) {
        showToastMessage("Note Deleted Successfully", 'delete');
        getAllNotes();
      }
    } catch (error) {
      if (
        error.response &&
        error.response.data &&
        error.response.data.message
      ) {
        console.log('An unexpected error occurred. Please try again. ');
      }
    }
  }

  // Search for a Note
  const onSearchNote = async (query) => {
    try {
      const response = await axiosInstance.get('/notes/search', {
        params: { query },
      });

      if (response.data && response.data.notes) {
        setNotesToDisplay(response.data.notes);
        setIsSearch(true);
      }
    } catch (error) {
      console.log(error);
    }
  }

  // Update IsPinned Note
  const updateIsPinned = async (noteData) => {
    const noteId = noteData._id;
    try {
      const response = await axiosInstance.put(
        '/notes/pin/' + noteId,
        { isPinned: !noteData.isPinned }
      );

      if (response.data && response.data.note) {
        showToastMessage("Note Updated Successfully");
        getAllNotes();
      }
    } catch (error) {
      console.error("Error updating isPinned:", error);
    }
  }

  const handleClearSearch = () => {
    setIsSearch(false);
    getAllNotes();
  }

  useEffect(() => {
    getAllNotes();
    getUserInfo();
    return () => { };
  }, []);

  return (
    <>
      <Navbar userInfo={userInfo} onSearchNote={onSearchNote} handleClearSearch={handleClearSearch} />

      <div className='container mx-auto p-4'>
        {notesToDisplay.length > 0 ? (
          <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-8 max-w-7xl mx-auto'>
            {notesToDisplay.map((item) => (
              <NoteCard
                key={item._id}
                title={item.title}
                date={item.createdOn}
                content={item.content}
                tags={item.tags}
                isPinned={item.isPinned}
                onEdit={() => handleEdit(item)}
                onDelete={() => deleteNote(item)}
                onPinNote={() => updateIsPinned(item)}
              />
            ))}
          </div>
        ) : (
          <EmptyCard
            imgSrc={isSearch ? NoDataImg : AddNotesImg}
            message={
              isSearch
                ? `Oops! No notes found matching your search.`
                : `Start creating your first note! Click the 'Add' button to note down your thoughts, ideas, and reminders. Lets's get started!`
            }
          />
        )}
      </div>

      <button
        className='w-16 h-16 flex items-center justify-center rounded-xl bg-blue-600 hover:bg-blue-700 fixed right-6 bottom-6 shadow-xl transition duration-200 z-40'
        onClick={() => {
          setOpenAddEditModal({ isShown: true, type: "add", data: null });
        }}
      >
        <MdAdd className="text-[32px] text-white" />
      </button>

      <Modal
        isOpen={openAddEditModal.isShown}
        onRequestClose={() => { }}
        style={{
          overlay: {
            backgroundColor: 'rgba(0, 0, 0, 0.6)',
            zIndex: 1000,
          },
          content: {
            width: '90%',
            maxWidth: '500px',
            maxHeight: '90vh',
            margin: 'auto',
            borderRadius: '12px',
            padding: '24px',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
            position: 'relative',
            top: '50%',
            transform: 'translateY(-50%)',
            overflowY: 'auto',
            border: 'none',
            outline: 'none',
          },
        }}
        contentLabel='Add/Edit Note'
      >

        <AddEditNotes
          type={openAddEditModal.type}
          noteData={openAddEditModal.data}
          onClose={() => {
            setOpenAddEditModal({ isShown: false, type: "add", data: null })
          }}
          getAllNotes={getAllNotes}
          showToastMessage={showToastMessage}
        />

      </Modal>

      <Toast
        isShown={showToastMsg.isShown}
        message={showToastMsg.message}
        type={showToastMsg.type}
        onClose={handleCloseToast}
      />
    </>
  )
}

export default Home