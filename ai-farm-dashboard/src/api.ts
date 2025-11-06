export interface InputData {
  region: string;
  inputs: {
    Soil_pH: number;
    Nitrogen: number;
    Phosphorus: number;
    Potassium: number;
    Rainfall: number;
    Temperature: number;
  };
}

export interface Recommendation {
  region: string;
  crop: string;
  fertilizerPlan: string;
  irrigation: string;
  confidence: number;
  explanation: string;
}

export async function getRecommendation(data: InputData): Promise<Recommendation> {
  const res = await fetch("http://127.0.0.1:8000/api/recommend", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!res.ok) throw new Error("Failed to fetch recommendation");
  return res.json();
}
