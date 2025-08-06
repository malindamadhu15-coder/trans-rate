import React from "react";

export default function Card({ item, handleOpenModal, handleDelete }) {
  return (
    <div
      key={item.id}
      className="border rounded-xl p-4 shadow hover:shadow-md transition"
    >
      <p>
        <span className="font-semibold">Customer:</span> {item.customer}
      </p>
      <p>
        <span className="font-semibold">Location:</span> {item.location}
      </p>
      <p>
        <span className="font-semibold">Marketing Person:</span>{" "}
        {item.marketing}
      </p>
      <p>
        <span className="font-semibold">Container:</span> {item.container}
      </p>
      <p>
        <span className="font-semibold">Rate:</span> {item.rate}
      </p>
      <div className="mt-3 flex gap-3">
        <button
          onClick={() => handleOpenModal(item)}
          className="px-3 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600"
        >
          Edit
        </button>
        <button
          onClick={() => handleDelete(item.id)}
          className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
