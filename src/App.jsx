import React, { useState } from "react";
import "./App.css";

export default function App() {
  const [good, setGood] = useState(0);
  const [average, setAverage] = useState(0);
  const [bad, setBad] = useState(0);

  return (
    <div className="app-container">
      <h1 className="title">🌟 Feedback Collector App 🌟</h1>

      {/* Buttons */}
      <div className="button-group">
        <button onClick={() => setGood(good + 1)} className="btn good">
          👍 Good
        </button>
        <button onClick={() => setAverage(average + 1)} className="btn average">
          🙂 Average
        </button>
        <button onClick={() => setBad(bad + 1)} className="btn bad">
          👎 Bad
        </button>
      </div>

      {/* Results */}
      <div className="results-card">
        <p>
          <span className="good-text">Good:</span> {good}
        </p>
        <p>
          <span className="average-text">Average:</span> {average}
        </p>
        <p>
          <span className="bad-text">Bad:</span> {bad}
        </p>
      </div>
    </div>
  );
}