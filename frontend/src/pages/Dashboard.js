import { useEffect, useState } from "react";
import axios from "axios";

const Dashboard = () => {
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    axios.get("http://localhost:5000/api/profile", { withCredentials: true })
      .then(res => setProfile(res.data.user))
      .catch(() => setError("You must be logged in to view your dashboard."));
  }, []);

  if (error) return <div className="text-center mt-10 text-red-500">{error}</div>;
  if (!profile) return <div className="text-center mt-10">Loading...</div>;

  return (
    <div className="max-w-lg mx-auto mt-10 p-6 bg-white shadow rounded">
      <h2 className="text-2xl font-bold mb-4 text-center">Your Profile</h2>
      <img src={profile.avatar} alt="avatar" className="w-24 h-24 rounded-full mx-auto mb-4" />
      <div className="text-lg font-semibold text-center">{profile.name}</div>
      <div className="text-gray-600 text-center mb-4">{profile.email}</div>
      <div className="mt-4">
        <h3 className="font-bold mb-2">Preferences</h3>
        <ul className="list-disc pl-6">
          {(profile.preferences || []).map((pref, i) => (
            <li key={i}>{pref}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Dashboard;
