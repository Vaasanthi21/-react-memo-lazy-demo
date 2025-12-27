import React, { useState, Suspense, lazy } from "react";

// ✅ Lazy load the heavy component
const HeavyComponent = lazy(() => import("./components/HeavyComponent"));

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <div style={{ padding: "20px" }}>
      <h1>React.memo & Lazy Loading Demo</h1>
      <button onClick={() => setCount((c) => c + 1)}>
        Counter: {count}
      </button>

      {/* ✅ Suspense fallback while lazy component loads */}
      <Suspense fallback={<div>Loading heavy component...</div>}>
        <HeavyComponent />
      </Suspense>
    </div>
  );
}
