import React from "react";

function HeavyComponent() {
  console.log("HeavyComponent rendered"); // Debug log to prove render behavior
  return (
    <div style={{ padding: "20px", background: "#eee", marginTop: "20px" }}>
      <h2>Heavy Component</h2>
      <p>This is a simulated heavy UI section.</p>
    </div>
  );
}

// ✅ Wrap with React.memo to prevent unnecessary re-renders
export default React.memo(HeavyComponent);
