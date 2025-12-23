import { useState } from "react";

function Settings() {
  const [settings, setSettings] = useState({
    name: "Admin",
    email: "admin@gmail.com",
    theme: "light",
  });

  const handleChange = (e) => {
    setSettings({
      ...settings,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = () => {
    alert("Settings saved successfully!");
  };

  return (
    <div className="flex-1 p-8 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">Settings</h1>

      <div className="bg-white p-6 rounded shadow max-w-md">
        {/* Name */}
        <label className="block mb-2 font-medium">Name</label>
        <input
          type="text"
          name="name"
          value={settings.name}
          onChange={handleChange}
          className="border p-2 w-full mb-4 rounded"
        />

        {/* Email */}
        <label className="block mb-2 font-medium">Email</label>
        <input
          type="email"
          name="email"
          value={settings.email}
          onChange={handleChange}
          className="border p-2 w-full mb-4 rounded"
        />

        {/* Theme */}
        <label className="block mb-2 font-medium">Theme</label>
        <select
          name="theme"
          value={settings.theme}
          onChange={handleChange}
          className="border p-2 w-full mb-6 rounded"
        >
          <option value="light">Light</option>
          <option value="dark">Dark</option>
        </select>

        <button
          onClick={handleSave}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Save Settings
        </button>
      </div>
    </div>
  );
}

export default Settings;
