import React from "react";

export default function Addbutton({ search, setSearch, handleOpenModal }) {
  return (
    <div className="flex justify-between mb-6">
      <input
        type="text"
        placeholder="Search"
        className="border px-4 py-2 rounded-md w-64 shadow"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <button
        onClick={() => handleOpenModal()}
        className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 shadow"
      >
        + Add New
      </button>
    </div>
  );
}
