import React from "react";
import SymptomChecker from "./components/SymptomChecker";
import "./App.css";

function App() {
  return (
    <div className="app-container">
      <h1>🩺 Healthcare Symptom Checker</h1>
      <SymptomChecker />
    </div>
  );
}

export default App;
