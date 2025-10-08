// backend/server.js
import express from "express";
import bodyParser from "body-parser";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import Symptom from "./models/Symptom.js";

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.log("❌ MongoDB connection error:", err));

dotenv.config();

const app = express();
app.use(bodyParser.json());
app.use(cors());

// ---------- POST API: /api/check-symptoms ----------
app.post("/api/check-symptoms", async (req, res) => {
  try {
    const { symptoms } = req.body;

    if (!symptoms || symptoms.trim() === "") {
      return res.status(400).json({ error: "Please enter symptoms" });
    }

    const lower = symptoms.toLowerCase();
    let conditions = [];
    let recommendations = [];

    // ---------- Symptom Logic ----------
    if (lower.includes("fever") && lower.includes("cough")) {
      conditions = ["Common Cold", "Influenza (Flu)", "Viral Infection"];
      recommendations = [
        "Drink plenty of fluids and rest.",
        "Take paracetamol for fever if needed.",
        "Consult a doctor if high fever lasts over 3 days."
      ];
    } 
    else if (lower.includes("fever")) {
      conditions = ["Viral Fever", "Typhoid", "Malaria"];
      recommendations = [
        "Stay hydrated and take adequate rest.",
        "Monitor your temperature regularly.",
        "Consult a doctor for a blood test if fever persists more than 2 days."
      ];
    } 
    else if (lower.includes("sore throat")) {
      conditions = ["Tonsillitis", "Throat Infection", "Common Cold"];
      recommendations = [
        "Gargle with warm salt water twice daily.",
        "Avoid cold drinks and spicy food.",
        "Use lozenges for temporary relief."
      ];
    } 
    else if (lower.includes("cough")) {
      conditions = ["Bronchitis", "Asthma", "Viral Infection"];
      recommendations = [
        "Drink warm fluids such as tea or soup.",
        "Avoid smoking or polluted environments.",
        "Seek medical advice if cough lasts over 2 weeks."
      ];
    } 
    else if (lower.includes("headache")) {
      conditions = ["Migraine", "Tension Headache", "Dehydration"];
      recommendations = [
        "Rest in a quiet, dark room.",
        "Avoid screen exposure and stay hydrated.",
        "If persistent, get checked for migraine triggers."
      ];
    } 
    else if (lower.includes("fatigue") || lower.includes("tired")) {
      conditions = ["Anemia", "Sleep Deprivation", "Vitamin Deficiency"];
      recommendations = [
        "Ensure 7–8 hours of quality sleep per night.",
        "Eat a balanced diet rich in iron and vitamins.",
        "Consult a doctor if fatigue persists."
      ];
    } 
    else if (lower.includes("stomach") || lower.includes("abdominal")) {
      conditions = ["Gastritis", "Food Poisoning", "Indigestion"];
      recommendations = [
        "Avoid spicy and oily foods.",
        "Stay hydrated with electrolyte drinks.",
        "Visit a doctor if pain is severe or persistent."
      ];
    } 
    else if (lower.includes("chest pain")) {
      conditions = ["Muscle Strain", "Heartburn", "Cardiac Issue (if severe)"];
      recommendations = [
        "Avoid heavy meals and caffeine.",
        "Seek immediate medical help if pain radiates to arm or jaw.",
        "Do not ignore chest discomfort with shortness of breath."
      ];
    } 
    else if (lower.includes("cold") || lower.includes("runny nose")) {
      conditions = ["Seasonal Allergy", "Common Cold", "Sinusitis"];
      recommendations = [
        "Use steam inhalation twice a day.",
        "Stay warm and drink hot fluids.",
        "Consult a doctor if symptoms persist over 5 days."
      ];
    } 
    else {
      conditions = ["General Fatigue", "Unidentified - Seek Medical Advice"];
      recommendations = [
        "Monitor your symptoms for 24–48 hours.",
        "Consult a healthcare provider if symptoms worsen."
      ];
    }

    // ---------- Disclaimer ----------
    const disclaimer =
      "⚠️ Disclaimer: This tool provides general information and is not a substitute for professional medical advice. Always consult a qualified healthcare provider.";

    res.json({ conditions, recommendations, disclaimer });
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ error: "Server error occurred" });
  }
});

// ---------- Start Server ----------
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Backend running on port ${PORT}`));
