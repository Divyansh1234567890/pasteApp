import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useParams, useSearchParams } from 'react-router-dom';
import { updateToPaste ,addToPaste } from '../redux/PasteSlice';


const ViewPastes = () => {
  const {id} = useParams();
  const allPastes = useSelector((state)=>state.paste.pastes);
  const paste = allPastes.filter((p)=>p._id===id)[0];
  console.log("final paste",paste)

  return (
    <div>

      <div className='flex flex-row gap-7 place-content-between'>

      <input className='rounded-xl border-red-300 border-2 mt-4'
      type="text"
      disabled
      value={paste.title}
      placeholder='enter title'
      onChange={(e)=>setTitle(e.target.value)}
       />

       </div>

       <div>
        <textarea 
        className='rounded-2xl mt-4 min-w-[500px] p-4 bg-gray-600'
        placeholder='enter content'
        disabled
        rows={20}
        value={paste.content}                
         onChange={(e) => setValue(e.target.value)}
        />
       </div>

    </div>
  )
}

export default ViewPastes
