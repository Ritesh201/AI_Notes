import { useState, useEffect } from "react";
import API from "../api/api";

export default function Dashboard(){

  const [notes,setNotes] = useState([]);
  const [title,setTitle] = useState("");
  const [content,setContent] = useState("");
  const [query,setQuery] = useState("");
  const [message,setMessage] = useState("");

  const userId = localStorage.getItem("userId");

  useEffect(()=>{
    loadNotes();
  },[]);

  // Load notes
  const loadNotes = async()=>{
    try{
      console.log('DashboarduserId',userId);
      const res = await API.get(`/notes/${userId}`);

      setNotes(res.data);

    }catch(err){

      setMessage("❌ Failed to load notes");

    }
  };

  // Create note
  const createNote = async()=>{

    try{

      await API.post("/notes",{
        title,
        content,
        userId
      });

      setMessage("✅ Note created successfully");

      setTitle("");
      setContent("");

      loadNotes();

    }catch(err){

      setMessage("❌ Failed to create note");

    }
  };

  // Delete note
  const deleteNote = async(id)=>{

    try{

      await API.delete(`/notes/${id}`);

      setMessage("🗑️ Note deleted");

      loadNotes();

    }catch(err){

      setMessage("❌ Failed to delete note");

    }
  };

  // AI Search
  const searchNotes = async()=>{

    try{

      const res = await API.get(`/notes/search?query=${query}`);

      setNotes(res.data);

      setMessage(`🔎 Found ${res.data.length} results`);

    }catch(err){

      setMessage("❌ Search failed");

    }
  };

  return(

    <div className="p-10 max-w-2xl mx-auto">

      <h1 className="text-2xl mb-4 font-bold">My Notes</h1>

      {/* Message */}
      {message && (
        <div className="mb-4 p-2 bg-gray-100 border rounded">
          {message}
        </div>
      )}

      {/* AI Search */}
      <div className="flex mb-5 gap-2">
        <input
          placeholder="Search with AI..."
          className="border p-2 flex-1"
          value={query}
          onChange={(e)=>setQuery(e.target.value)}
        />

        <button
          className="bg-purple-500 text-white px-4 rounded"
          onClick={searchNotes}
        >
          Search
        </button>
      </div>

      {/* Create Note */}
      <div className="mb-5">

        <input
          placeholder="Title"
          className="border p-2 w-full mb-2"
          value={title}
          onChange={(e)=>setTitle(e.target.value)}
        />

        <textarea
          placeholder="Content"
          className="border p-2 w-full"
          value={content}
          onChange={(e)=>setContent(e.target.value)}
        />

        <button
          className="bg-blue-500 text-white p-2 mt-2 rounded"
          onClick={createNote}
        >
          Add Note
        </button>

      </div>

      {/* Notes List */}
      {notes.length === 0 && (
        <p className="text-gray-500">No notes found</p>
      )}

      {notes.map(note=>(
        <div key={note.id} className="border p-3 mb-2 rounded shadow-sm">

          <h3 className="font-bold">{note.title}</h3>

          <p className="text-gray-700">{note.content}</p>

          <button
            onClick={()=>deleteNote(note.id)}
            className="text-red-500 mt-2"
          >
            Delete
          </button>

        </div>
      ))}

    </div>
  );
}