import React, { useEffect, useState } from "react";
import { getAuthToken, log } from "../api/api"; // fixed “…” to "../"

export default function LoggerDemo() {
const [logs, setLogs] = useState([]);
const [form, setForm] = useState({
level: "error",
source: "frontend",
message: ""
});

// Authenticate once when page loads
useEffect(() => {
getAuthToken();
}, []);

const handleSubmit = async (e) => {
e.preventDefault();
await log(form.source, form.level, null, form.message); // fixed call
setLogs((prev) => [form, ...prev]); // fixed “…” to ...
setForm({ ...form, message: "" }); // fixed “…” to ...
};

return (
<div className="min-h-screen bg-gray-900 text-white p-8">
<h1 className="text-3xl font-bold mb-6">Logging Demo</h1>

  {/* Log Form */}
  <form onSubmit={handleSubmit} className="bg-gray-800 p-6 rounded-xl shadow-xl space-y-4 max-w-md">
    <div>
      <label className="block mb-1">Log Level</label>
      <select
        className="p-2 w-full rounded bg-gray-700"
        value={form.level}
        onChange={(e) => setForm({ ...form, level: e.target.value })}
      >
        <option value="info">Info</option>
        <option value="warning">Warning</option>
        <option value="error">Error</option>
      </select>
    </div>

    <div>
      <label className="block mb-1">Source</label>
      <input
        className="p-2 w-full rounded bg-gray-700"
        type="text"
        value={form.source}
        onChange={(e) => setForm({ ...form, source: e.target.value })}
      />
    </div>

    <div>
      <label className="block mb-1">Message</label>
      <textarea
        className="p-2 w-full rounded bg-gray-700"
        rows="3"
        value={form.message}
        onChange={(e) => setForm({ ...form, message: e.target.value })}
      />
    </div>

    <button
      type="submit"
      className="px-4 py-2 bg-green-600 rounded hover:bg-green-700"
    >
      Send Log
    </button>
  </form>

  {/* Logs List */}
  <div className="mt-8">
    <h2 className="text-xl font-semibold mb-4">Recently Sent Logs:</h2>
    <ul className="space-y-2">
      {logs.map((l, i) => (
        <li key={i} className="p-3 bg-gray-700 rounded">
          <strong>[{l.level}]</strong> {l.source}: {l.message}
        </li>
      ))}
    </ul>
  </div>
</div>
);
}
