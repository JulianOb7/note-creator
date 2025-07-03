import React from "react";

interface DeleteNoteButtonProps {
  noteId: number;
  onDeleted: () => void;
}

const DeleteNoteButton: React.FC<DeleteNoteButtonProps> = ({
  noteId,
  onDeleted,
}) => {
  const handleDelete = () => {};

  return (
    <button className="btn btn-danger btn-sm" onClick={handleDelete}>
      Delete
    </button>
  );
};

export default DeleteNoteButton;
