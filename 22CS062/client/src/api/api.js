import axios from "axios";

const BASE_URL = "http://20.244.56.144";

// Credentials (replace with your own)
const credentials = {
  email: "v.hari2812@gmail.com",
  name: "HariPrasath",
  rollNo: "22cs062",
  accessCode: "rBPfSS",
  clientID: "e81a80e8-be61-45f8-9619-0fc5f4451b35",
  clientSecret: "ZqCfnvWkTmUsXaaR"
};

// Get and store auth token
export async function getAuthToken() {
  try {
    const res = await axios.post(`${BASE_URL}/evaluation-service/auth`, credentials);
    localStorage.setItem("authToken", res.data.access_token);
    console.log("Auth token received");
    return res.data.access_token;
  } catch (err) {
    console.error("Auth failed:", err.message);
  }
}

// Send a log
export async function log({ level, source, message }) {
  const token = localStorage.getItem("authToken");
  if (!token) {
    console.warn("No auth token found. Please authenticate first.");
    return;
  }

  try {
    const res = await axios.post(
      `${BASE_URL}/log`,
      {
        level,
        source,
        message,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      }
    );

    console.log("Log sent:", { level, source, message });
    return res.data;
  } catch (err) {
    console.error("Failed to send log:", err.message);
  }
}
