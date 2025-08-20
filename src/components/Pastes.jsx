import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { removeToPaste } from "../redux/PasteSlice";
import toast from "react-hot-toast";
import ShareData from "./ShareData";
import { NavLink } from "react-router-dom";

const Pastes = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [showShare, setShowShare] = useState(false);
  const [sharePaste, setSharePaste] = useState(null);

  function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString('en-GB', { 
    day: 'numeric', 
    month: 'long', 
    year: 'numeric' 
  });
}


  const pastes = useSelector((state) => state.paste.pastes);
  const dispatch = useDispatch();

  const filteredData = pastes.filter((paste) =>
    paste.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  function handleDelete(pasteId) {
    dispatch(removeToPaste(pasteId));
  }

  function handleShare(paste) {
    setSharePaste(paste);
    setShowShare(true);
  }

  return (
    <div>
      <input
        className="p-2 rounded-2xl min-w-[600px] bg-gray-700 mt-5"
        type="search"
        placeholder="search here"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <div className="flex flex-col gap-5">
        {filteredData.map((paste) => {
          return (
            <div
              className="border-2 bg-gray-600 mt-4 rounded-2xl"
              key={paste._id}
            >
              <div>{paste.title}</div>
              <div>{paste.content}</div>

              <div className="flex flex-row place-content-evenly gap-4">
                <button>
                  <a href={`/?pasteId=${paste?._id}`}>edit</a>
                   
                  </button>
                <NavLink
                  to={`/pastes/${paste?._id}`}
                  className="bg-neutral-900  px-4 py-2 rounded-md no-underline"
                >
                  View
                </NavLink>

                <button onClick={() => handleDelete(paste?._id)}>delete</button>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(paste.content);
                    toast.success("copied to clipboard");
                  }}
                >
                  copy
                </button>
                <button onClick={() => handleShare(paste)}>share</button>
              </div>
              <div>
                
                {formatDate(paste.createdAt)}
                </div>
            </div>
          );
        })}
      </div>

      {showShare && <ShareData />}
    </div>
  );
};

export default Pastes;
