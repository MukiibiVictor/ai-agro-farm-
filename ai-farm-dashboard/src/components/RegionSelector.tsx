import React from "react";

export default function RegionSelector({regions, value, onChange}){
  return (
    <div className="card p-4 bg-white rounded shadow">
      <label className="block text-sm font-medium text-gray-700 mb-2">Select Region</label>
      <select value={value} onChange={e=>onChange(e.target.value)} className="w-full p-2 border rounded">
        {regions.map(r => <option key={r} value={r}>{r}</option>)}
      </select>
    </div>
  )
}
