import { useState } from "react";
import { getRecommendation } from "./api";

interface Inputs {
  Soil_pH: number;
  Nitrogen: number;
  Phosphorus: number;
  Potassium: number;
  Rainfall: number;
  Temperature: number;
}

interface Recommendation {
  region: string;
  crop: string;
  fertilizerPlan: string;
  irrigation: string;
  confidence: number;
  explanation: string;
}

function App() {
  const [region, setRegion] = useState("Eastern Uganda");
  const [inputs, setInputs] = useState<Inputs>({
    Soil_pH: 6.4,
    Nitrogen: 0.3,
    Phosphorus: 22,
    Potassium: 160,
    Rainfall: 1100,
    Temperature: 26,
  });
  const [recommendation, setRecommendation] = useState<Recommendation | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    try {
      setLoading(true);
      setError(null);
      const result = await getRecommendation({ region, inputs });
      setRecommendation(result);
    } catch (err: any) {
      console.error(err);
      setError("Failed to connect to backend");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen p-8 bg-gray-50">
      <h1 className="text-3xl font-bold text-green-700 mb-6">
        🌿 AI Farming Dashboard
      </h1>

      <div className="space-y-4 bg-white shadow-md p-6 rounded-lg max-w-md">
        <h2 className="text-xl font-semibold">Enter Soil & Environment Data</h2>

        {Object.entries(inputs).map(([key, value]) => (
          <div key={key} className="flex justify-between items-center">
            <label className="capitalize">{key.replace("_", " ")}:</label>
            <input
              type="number"
              step="any"
              value={value}
              onChange={(e) =>
                setInputs({
                  ...inputs,
                  [key]: parseFloat(e.target.value) || 0,
                })
              }
              className="border rounded px-2 py-1 w-24"
            />
          </div>
        ))}

        <button
          onClick={handleGenerate}
          disabled={loading}
          className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 disabled:opacity-50"
        >
          {loading ? "Generating..." : "Generate Recommendation"}
        </button>

        {error && (
          <p className="text-red-500 text-sm mt-2">
            ⚠️ {error}
          </p>
        )}
      </div>

      {recommendation && (
        <div className="mt-8 p-6 bg-white shadow-md rounded-lg max-w-md">
          <h2 className="text-2xl font-semibold text-green-700 mb-4">
            Recommendation
          </h2>
          <p><strong>Crop:</strong> {recommendation.crop}</p>
          <p><strong>Fertilizer:</strong> {recommendation.fertilizerPlan}</p>
          <p><strong>Irrigation:</strong> {recommendation.irrigation}</p>
          <p><strong>Confidence:</strong> {recommendation.confidence}</p>
          <p className="text-sm text-gray-600 italic mt-2">
            {recommendation.explanation}
          </p>
        </div>
      )}
    </div>
  );
}

export default App;
