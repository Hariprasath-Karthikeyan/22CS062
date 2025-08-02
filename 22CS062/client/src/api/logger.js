import axios from "axios";

export async function log(source, level, _pkg, message) {
const token = localStorage.getItem("authToken");
if (!token) {
console.warn("No auth token found. Please authenticate first.");
return;
}

try {
await axios.post("http://20.244.56.144/log", {
level,
source,
message
}, {
headers: {
Authorization: `Bearer ${token}`,
"Content-Type": "application/json",
},
});

console.log("Log sent:", { source, level, message });
} catch (err) {
console.error("Failed to send log:", err.message);
}
}
