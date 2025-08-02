// api.js
import axios from "axios";

const BASE_URL = "http://20.244.56.144/evaluation-service";

export async function registerUser() {
  try {
    const res = await axios.post(`${BASE_URL}/register`, {
      email: "v.hari2812@gmail.com",
      name: "HariPrasath",
      mobileNo: "9361876698",
      githubUsername: "Hariprasath-Karthikeyan",
      rollNo: "22CS062",
      accessCode: "rBPfSS"
    });
    return res.data; 
  } catch (error) {
    console.error("Registration failed:", error.response?.data || error.message);
    throw error;
  }
}

// 🔹 Call this to get Bearer token using clientID/clientSecret
export async function getAuthToken(clientID, clientSecret) {
  try {
    const res = await axios.post(`${BASE_URL}/auth`, {
      email: "v.hari2812@gmail.com",
      name: "HariPrasath",
      rollNo: "22CS062",
      accessCode: "rBPfSS",
      clientID: "e81a80e8-be61-45f8-9619-0fc5f4451b35",
      clientSecret: "ZqCfnvWkTmUsXaaR"
    });

    const token = res.data.access_token;
    localStorage.setItem("authToken", token);
    return token;
  } catch (error) {
    console.error("Auth failed:", error.response?.data || error.message);
    throw error;
  }
}
