import React from "react";

export default function Recommendations({recommendation}){
  if(!recommendation) return (
    <div className="p-4 bg-white rounded shadow">
      <p className="text-gray-500">No recommendation yet. Fill inputs and click Generate Recommendations.</p>
    </div>
  );

  return (
    <div className="p-4 bg-white rounded shadow">
      <h3 className="text-xl font-bold">Recommendation — {recommendation.crop}</h3>
      <div className="mt-3 space-y-2">
        <div><strong>Fertilizer:</strong> {recommendation.fertilizerPlan}</div>
        <div><strong>Irrigation:</strong> {recommendation.irrigation}</div>
        <div className="text-sm text-gray-600 mt-2"><em>{recommendation.explanation}</em></div>
      </div>
    </div>
  );
}
