import { useEffect } from "react";
import LoggerDemo from "./components/LoggerDemo.jsx";
import { getAuthToken } from "./api/api"; // ✅ fixed import path

function App() {
  useEffect(() => {
    async function fetchToken() {
      const token = await getAuthToken();
      console.log("Token saved:", token);
    }
    fetchToken();
  }, []);

  return (
    <div>
      <LoggerDemo />
    </div>
  );
}

export default App;
