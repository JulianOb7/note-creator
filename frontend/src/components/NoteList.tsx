import React from "react";
import { Note } from "../models/Note";

interface NoteListProps {
  notes: Note[];
  refreshNotes: () => void;
}

const NoteList: React.FC<NoteListProps> = ({ notes }) => {
  return (
    <div className="row">
      {notes.map((note) => (
        <div className="col-md-4 mb-4" key={note.id}>
          <div className="card h-100">
            <div className="card-body">
              <h5 className="card-title">{note.title}</h5>
              <p className="card-text">{note.content}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default NoteList;
