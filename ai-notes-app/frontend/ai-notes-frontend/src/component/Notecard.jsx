import { useState } from "react";

export default function NoteCard({ note, onDelete, onUpdate }) {

  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(note.title);
  const [content, setContent] = useState(note.content);

  const handleUpdate = () => {
    onUpdate(note.id, { title, content });
    setEditing(false);
  };

  return (
    <div className="border rounded-lg p-4 shadow-md mb-3 bg-white">

      {editing ? (
        <>
          <input
            className="border p-2 w-full mb-2"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <textarea
            className="border p-2 w-full mb-2"
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />

          <div className="flex gap-2">
            <button
              onClick={handleUpdate}
              className="bg-green-500 text-white px-3 py-1 rounded"
            >
              Save
            </button>

            <button
              onClick={() => setEditing(false)}
              className="bg-gray-400 text-white px-3 py-1 rounded"
            >
              Cancel
            </button>
          </div>
        </>
      ) : (
        <>
          <h3 className="text-lg font-semibold">{note.title}</h3>

          <p className="text-gray-700 mt-1">{note.content}</p>

          <div className="flex gap-3 mt-3">

            <button
              onClick={() => setEditing(true)}
              className="text-blue-500"
            >
              Edit
            </button>

            <button
              onClick={() => onDelete(note.id)}
              className="text-red-500"
            >
              Delete
            </button>

          </div>
        </>
      )}

    </div>
  );
}