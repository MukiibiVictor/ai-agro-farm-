import React from "react";

function Field({label, name, value, onChange}){
  return (
    <div className="flex items-center gap-3">
      <label className="w-36 text-sm">{label}</label>
      <input value={value ?? ""} onChange={e=>onChange({[name]: e.target.value ? Number(e.target.value) : null})} className="flex-1 p-2 border rounded" />
    </div>
  );
}

export default function SoilForm({inputs, onChange}){
  const fields = [
    ["Soil pH","Soil_pH"],
    ["Nitrogen","Nitrogen"],
    ["Phosphorus","Phosphorus"],
    ["Potassium","Potassium"],
    ["Rainfall (mm)","Rainfall"],
    ["Temperature (°C)","Temperature"]
  ];

  return (
    <div className="card p-4 bg-white rounded shadow space-y-3">
      <h3 className="font-semibold">Soil & Environment Input</h3>
      <div className="space-y-2">
        {fields.map(([label,name]) => (
          <Field key={name} label={label} name={name} value={inputs[name]} onChange={onChange} />
        ))}
      </div>
    </div>
  );
}
