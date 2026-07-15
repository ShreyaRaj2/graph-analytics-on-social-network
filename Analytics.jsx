// Location: frontend/src/pages/Analytics.jsx

import { BarChart3 } from 'lucide-react';

function Analytics() {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white mb-2">Analytics Dashboard</h1>
        <p className="text-gray-400">Detailed metrics and performance indicators</p>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="bg-gray-800 bg-opacity-50 border border-cyan-500 border-opacity-30 rounded-xl p-6 backdrop-blur-xl">
          <div className="flex items-center gap-3 mb-4">
            <BarChart3 className="w-6 h-6 text-cyan-400" />
            <h2 className="text-xl font-bold text-white">Subscriber Growth</h2>
          </div>
          <div className="h-64 bg-gray-700 bg-opacity-30 rounded-lg flex items-center justify-center">
            <p className="text-gray-400">Line Chart Coming Soon</p>
          </div>
        </div>

        <div className="bg-gray-800 bg-opacity-50 border border-purple-500 border-opacity-30 rounded-xl p-6 backdrop-blur-xl">
          <div className="flex items-center gap-3 mb-4">
            <BarChart3 className="w-6 h-6 text-purple-400" />
            <h2 className="text-xl font-bold text-white">Views Over Time</h2>
          </div>
          <div className="h-64 bg-gray-700 bg-opacity-30 rounded-lg flex items-center justify-center">
            <p className="text-gray-400">Line Chart Coming Soon</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Analytics;
