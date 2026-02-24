import React, { useState, useEffect } from "react";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [clicks, setClicks] = useState(0);
  const [themeDark, setThemeDark] = useState(false);
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    console.log("App Mounted Successfully");
  }, []);

  const styleObj = {
    backgroundColor: themeDark ? "#222" : "#eeeeee",
    color: themeDark ? "#fff" : "#000",
    minHeight: "100vh",
    padding: "25px",
    textAlign: "center",
  };

  return (
    <div style={styleObj}>
      <h1>Student Dashboard</h1>

      <h2>{isLoggedIn ? "Logged In" : "Logged Out"}</h2>
      <button onClick={() => setIsLoggedIn(!isLoggedIn)}>
        {isLoggedIn ? "Sign Out" : "Sign In"}
      </button>

      <hr />

      <h2>Total Clicks: {clicks}</h2>
      <button onClick={() => setClicks(clicks + 1)}>Increase</button>

      <hr />

      <button onClick={() => setThemeDark(!themeDark)}>Switch Theme</button>

      <hr />

      <h3>Feedback Section</h3>
      <input
        type="text"
        placeholder="Enter feedback"
        value={feedback}
        onChange={(e) => setFeedback(e.target.value)}
      />
      <p>Typed Feedback: {feedback}</p>
    </div>
  );
}

export default App;
