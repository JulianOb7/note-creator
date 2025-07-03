import React from "react";

const CategoryList: React.FC = () => {
  return (
    <div className="mb-4">
      <h2 className="mb-3">Categories</h2>
      <ul className="list-group">
        <li className="list-group-item">Category 1</li>
        <li className="list-group-item">Category 2</li>
      </ul>
    </div>
  );
};

export default CategoryList;
