import React from "react";

export default function Modal({
  editingID,
  form,
  handleChange,
  containerTypes,
  handleSave,
  handleCloseModal
}) {
  return (
    <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex item-center justify-center">
      <div className="bg-white p-6 rounded-xl shadow-lg w-full max-w-md relative">
        <h2 className="text-lg font-bold mb-4">
          {editingID ? "Edit Rate" : "Add Rate"}
        </h2>

        <div className="space-y-3">
          <input
            name="customer"
            placeholder="Customer Name"
            value={form.customer}
            onChange={handleChange}
            className="w-full border px-4 py-2 rounded"
          />
          <input
            name="location"
            placeholder="Location"
            value={form.location}
            onChange={handleChange}
            className="w-full border px-4 py-2 rounded"
          />
          <input
            name="marketing"
            placeholder="Marketing Name"
            value={form.marketing}
            onChange={handleChange}
            className="w-full border px-4 py-2 rounded"
          />
          <select
            name="container"
            value={form.container}
            onChange={handleChange}
            className="w-full border px-4 py-2 rounded"
          >
            {containerTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          <input
            name="rate"
            placeholder="Rate"
            value={form.rate}
            onChange={handleChange}
            className="w-full border px-4 py-2 rounded"
          />
          <div className="flex justify-end gap-3 mt-6">
            <button
              onClick={handleCloseModal}
              className="px-4 py-2 rounded bg-gray-300 hover:bg-gray-400"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700"
            >
              Save
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
