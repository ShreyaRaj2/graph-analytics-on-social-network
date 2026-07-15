// Location: frontend/src/pages/Settings.jsx

import { Settings as SettingsIcon, Moon, Sun } from 'lucide-react';

function Settings() {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white mb-2">Settings</h1>
        <p className="text-gray-400">Manage your account and preferences</p>
      </div>

      <div className="max-w-2xl space-y-6">
        {/* Theme Settings */}
        <div className="bg-gray-800 bg-opacity-50 border border-cyan-500 border-opacity-30 rounded-xl p-6 backdrop-blur-xl">
          <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
            <Moon className="w-5 h-5 text-cyan-400" />
            Appearance
          </h2>
          <div className="space-y-4">
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="radio" name="theme" defaultChecked className="w-4 h-4" />
              <span className="text-white">Dark Mode (Default)</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="radio" name="theme" className="w-4 h-4" />
              <span className="text-white">Light Mode</span>
            </label>
          </div>
        </div>

        {/* Privacy Settings */}
        <div className="bg-gray-800 bg-opacity-50 border border-purple-500 border-opacity-30 rounded-xl p-6 backdrop-blur-xl">
          <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
            <SettingsIcon className="w-5 h-5 text-purple-400" />
            Privacy
          </h2>
          <div className="space-y-4">
            <label className="flex items-center justify-between">
              <span className="text-white">Allow data collection</span>
              <input type="checkbox" defaultChecked className="w-4 h-4" />
            </label>
            <label className="flex items-center justify-between">
              <span className="text-white">Public profile</span>
              <input type="checkbox" className="w-4 h-4" />
            </label>
          </div>
        </div>

        {/* Danger Zone */}
        <div className="bg-red-500 bg-opacity-10 border border-red-500 border-opacity-30 rounded-xl p-6">
          <h2 className="text-xl font-bold text-red-400 mb-4">Danger Zone</h2>
          <button className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition">
            Delete Account
          </button>
        </div>
      </div>
    </div>
  );
}

export default Settings;
