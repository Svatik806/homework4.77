import React, { useState } from "react";
import { useOnlineStatus } from "./shared/hooks/useOnlineStatus";

const App = () => {
  const [clicks, setClicks] = useState(0);

 const isOnline = useOnlineStatus()

  return (
    <>
      <div>
        <h1>{isOnline ? "You are Online" : "You are Offline"}</h1>
        <button onClick={() => setClicks(clicks + 1)}>Clicks {clicks}</button>
      </div>
    </>
  );
};

export default App;
