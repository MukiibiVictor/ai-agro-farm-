import React from "react";

export default function Simulator({inputs, onChange}){
  // simple sliders for Rainfall and Nitrogen
  const setVal = (k,v)=> onChange({[k]: Number(v)});
  return (
    <div className="p-4 bg-white rounded shadow">
      <h3 className="font-semibold">What-if Simulator</h3>
      <div className="mt-3 space-y-4">
        <div>
          <label className="block text-sm">Rainfall (mm): {inputs.Rainfall ?? "—"}</label>
          <input type="range" min="0" max="2000" value={inputs.Rainfall ?? 800} onChange={e=>setVal("Rainfall", e.target.value)} />
        </div>
        <div>
          <label className="block text-sm">Nitrogen: {inputs.Nitrogen ?? "—"}</label>
          <input type="range" min="0" max="1.5" step="0.01" value={inputs.Nitrogen ?? 0.3} onChange={e=>setVal("Nitrogen", e.target.value)} />
        </div>
      </div>
      <p className="text-xs text-gray-500 mt-3">Adjust sliders to see how recommendations change. This is a front-end simulator — replace with model-backed predictions when ready.</p>
    </div>
  );
}
