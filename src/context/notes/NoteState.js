import { useState } from "react";
import NoteContext from "./noteContext";

const NoteState = (props) => {
  const host = "http://localhost:5000";
  const notesInitial = [];
  const [notes, setNotes] = useState(notesInitial);

  // ✅ Get all notes
  const getNotes = async () => {
    try {
      const response = await fetch(`${host}/api/notes/fetchallnotes`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'auth-token': localStorage.getItem('token') // ✅ Fetch token at call time
        }
      });

      const json = await response.json();

      if (Array.isArray(json)) {
        setNotes(json);
      } else {
        console.error("getNotes error response:", json);
        setNotes([]); // prevent map error
      }
    } catch (error) {
      console.error("getNotes failed:", error);
    }
  };

  // ✅ Add a new note
  const addNote = async (title, description, tag) => {
    try {
      const response = await fetch(`${host}/api/notes/addnote`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'auth-token': localStorage.getItem('token')
        },
        body: JSON.stringify({ title, description, tag })
      });

      const note = await response.json();

      if (note._id) {
        setNotes(notes.concat(note));
      } else {
        console.error("addNote error response:", note);
      }
    } catch (error) {
      console.error("addNote failed:", error);
    }
  };

  // ✅ Delete a note
  const deleteNote = async (id) => {
    try {
      await fetch(`${host}/api/notes/deletenote/${id}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          'auth-token': localStorage.getItem('token')
        }
      });

      const newNotes = notes.filter((note) => note._id !== id);
      setNotes(newNotes);
    } catch (error) {
      console.error("deleteNote failed:", error);
    }
  };

  // ✅ Edit a note
  const editNote = async (id, title, description, tag) => {
    try {
      const response = await fetch(`${host}/api/notes/updatenote/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'auth-token': localStorage.getItem('token')
        },
        body: JSON.stringify({ title, description, tag })
      });

      const json = await response.json();

      if (json.success || json._id) {
        const updatedNotes = notes.map(note =>
          note._id === id ? { ...note, title, description, tag } : note
        );
        setNotes(updatedNotes);
      } else {
        console.error("editNote error response:", json);
      }
    } catch (error) {
      console.error("editNote failed:", error);
    }
  };

  return (
    <NoteContext.Provider value={{ notes, addNote, deleteNote, editNote, getNotes }}>
      {props.children}
    </NoteContext.Provider>
  );
};

export default NoteState;
