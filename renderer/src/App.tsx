import { useEffect, useState } from "react";

function App() {
  const [msg, setMsg] = useState("");

  useEffect(() => {
    window.api.ping().then(setMsg);
  }, []);

  return (
    <div>
  <h1>{msg}</h1> 
  <h1>{"Hello"}</h1>
  </div>
  );
}

export default App;