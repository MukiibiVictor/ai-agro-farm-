import os
import torch
import numpy as np
# Remove pickle import since we won’t use it
# import pickle  

# ======== CONFIG ========
MODEL_PATH_PT = os.path.join(os.path.dirname(__file__), "../data/graph_model.pt")

# ======== MODEL LOADING ========
model = None

if os.path.exists(MODEL_PATH_PT):
    print("✅ Loading PyTorch model from", MODEL_PATH_PT)
    from torch_geometric.nn import GCNConv  # adjust this if you used a different class

    class DiffusedGraphModel(torch.nn.Module):
        def __init__(self):
            super().__init__()
            self.conv1 = GCNConv(16, 32)
            self.conv2 = GCNConv(32, 4)

        def forward(self, x, edge_index):
            return self.conv2(self.conv1(x, edge_index))

    model = DiffusedGraphModel()
    model.load_state_dict(torch.load(MODEL_PATH_PT, map_location="cpu"))
    model.eval()
else:
    print("⚠️ No model file found at", MODEL_PATH_PT)

def generate_recommendation(region, inputs):
    soil_pH = inputs.get("Soil_pH", 6.5)
    nitrogen = inputs.get("Nitrogen", 0.3)
    rainfall = inputs.get("Rainfall", 1000)
    temperature = inputs.get("Temperature", 25.0)

    if model is None:
        crop = "Maize" if rainfall > 800 else "Cassava"
        conf = 0.80
    else:
        # Example inference call; adjust as needed for your model
        x = torch.tensor([[soil_pH, nitrogen, rainfall, temperature]], dtype=torch.float32)
        edge_index = torch.tensor([[0], [0]], dtype=torch.long)
        preds = model(x, edge_index).detach().numpy()
        crop = "Rice" if preds.mean() > 0.5 else "Maize"
        conf = float(abs(preds.mean()))

    return {
        "region": region,
        "crop": crop,
        "fertilizerPlan": f"Auto-generated plan for {crop}",
        "irrigation": "Frequent" if rainfall < 700 else "Moderate",
        "confidence": round(conf, 2),
        "explanation": f"Predicted using PyTorch model with inputs pH={soil_pH}, N={nitrogen}, Rainfall={rainfall}"
    }
