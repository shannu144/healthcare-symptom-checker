import mongoose from "mongoose";

const SymptomSchema = new mongoose.Schema({
  symptoms: { type: String, required: true },
  conditions: { type: [String], required: true },
  recommendations: { type: [String], required: true },
  timestamp: { type: Date, default: Date.now }
});

export default mongoose.model("Symptom", SymptomSchema);
