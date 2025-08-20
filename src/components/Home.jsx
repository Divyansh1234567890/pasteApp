import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import { updateToPaste ,addToPaste } from '../redux/PasteSlice';



const Home = () => {
  const [title,setTitle] = useState("");
  const [value,setValue] = useState("");
  const [searchParams,setSearchParams] = useSearchParams("pasteId");
  const pasteId = searchParams.get("pasteId");
  const dispatch = useDispatch();
  const allPastes = useSelector((state)=>state.paste.pastes);

useEffect(()=>{
if(pasteId){
  const paste = allPastes.find((p)=>p._id===pasteId);
  setTitle(paste.title);
  setValue(paste.content);
}
},[pasteId])


function createPaste(){
  const paste = {
    title:title,
    content:value,
    _id:pasteId || Date.now().toString(36),
    createdAt:new Date().toISOString(),

  }
  if(pasteId){
    //update
    dispatch(updateToPaste(paste))
  }
  else {
    //create
    dispatch(addToPaste(paste))
  }

  //after creation or updation
  setTitle("")
  setValue("")
  setSearchParams({})

}


  return (
    <div>

      <div className='flex flex-row gap-7 place-content-between'>

      <input className='rounded-xl border-red-300 border-2 mt-4'
      type="text"
      value={title}
      placeholder='enter title'
      onChange={(e)=>setTitle(e.target.value)}
       />

      <button onClick={createPaste} className='rounded-2xl mt-2'>
        {
          pasteId?"update my paste":"create my paste"
        }
      </button>

       </div>

       <div>
        <textarea 
        className='rounded-2xl mt-4 min-w-[500px] p-4 bg-gray-600'
        placeholder='enter content'
        rows={20}
        value={value}                
         onChange={(e) => setValue(e.target.value)}
        />
       </div>

    </div>
  )
}

export default Home
