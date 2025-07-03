import React from "react";

const FilterNote: React.FC = () => {
  return (
    <div className="mb-4">
      <label className="form-label me-2">Filter by category:</label>
      <select className="form-select w-auto d-inline-block" disabled>
        <option>All</option>
      </select>
    </div>
  );
};

export default FilterNote;
