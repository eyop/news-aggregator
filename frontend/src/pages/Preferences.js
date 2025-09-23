import { useState } from "react";
import axios from "axios";

const Preferences = () => {
  const [preferences, setPreferences] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/preferences", {
        userId: "your_user_id", // Replace with actual user ID from auth
        preferences: preferences.split(",").map(p => p.trim())
      });
      setMessage("Preferences updated!");
    } catch {
      setMessage("Failed to update preferences.");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white shadow rounded">
      <h2 className="text-2xl font-bold mb-4 text-center">Set Your Preferences</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter categories, separated by commas"
          className="w-full p-2 mb-2 border rounded"
          value={preferences}
          onChange={e => setPreferences(e.target.value)}
        />
        <button type="submit" className="w-full bg-blue-500 text-white p-2 rounded">Save Preferences</button>
      </form>
      {message && <div className="mt-4 text-center text-green-600">{message}</div>}
    </div>
  );
};

export default Preferences;
