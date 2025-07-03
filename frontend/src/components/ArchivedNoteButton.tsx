import React from "react";

interface ArchivedNoteButtonProps {
  noteId: number;
  archived: boolean;
  onArchived: () => void;
}

const ArchivedNoteButton: React.FC<ArchivedNoteButtonProps> = ({
  noteId,
  archived,
  onArchived,
}) => {
  return (
    <button className="btn btn-warning">
      {archived ? "Unarchive" : "Archive"}
    </button>
  );
};

export default ArchivedNoteButton;
