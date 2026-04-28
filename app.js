import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [score, setScore] = useState(0);
  const [showPopup, setShowPopup] = useState(false);

  const handleClick = () => {
    const newScore = score + 1;
    setScore(newScore);

    // har 10 ball bo‘lganda popup chiqadi
    if (newScore % 10 === 0) {
      setShowPopup(true);

      setTimeout(() => {
        setShowPopup(false);
      }, 1500);
    }
  };

  const resetGame = () => {
    setScore(0);
    setShowPopup(false);
  };

  return (
    <div className="container">
      <h1>Click Game 🎮</h1>

      <h2>Score: {score}</h2>

      <button onClick={handleClick} className="btn">
        Click me!
      </button>

      <button onClick={resetGame} className="btn reset">
        Reset
      </button>

      {showPopup && (
        <div id="popup" className="popup">
          🎉 Good job!
        </div>
      )}
    </div>
  );
}

export default App;
