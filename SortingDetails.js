import React from "react";

export default function SortingDetails({
  selectedContainer,
  containerTypes,
  setSelectedMonth,
  setSelectedContainer,
  selectedMonth,
}) {
  return (
    <div className="flex flex-wrap gap-4 mb-4">
      {/* Filter: Container */}
      <select
        value={selectedContainer}
        onChange={(e) => setSelectedContainer(e.target.value)}
        className="border px-4 py-2 rounded"
      >
        <option value="">All Containers</option>
        {containerTypes.map((type) => (
          <option key={type} value={type}>
            {type}
          </option>
        ))}
      </select>

      {/* Filter: Month */}
      <select
        value={selectedMonth}
        onChange={(e) => setSelectedMonth(e.target.value)}
        className="border px-4 py-2 rounded"
      >
        <option value="">All Months</option>
        {Array.from({ length: 12 }, (_, i) => {
          const date = new Date(0, i);
          return (
            <option key={i} value={i + 1}>
              {date.toLocaleString("default", { month: "long" })}
            </option>
          );
        })}
      </select>
    </div>
  );
}
