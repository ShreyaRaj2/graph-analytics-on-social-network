// Location: frontend/src/components/AnalyticsCard.jsx

function AnalyticsCard({ icon: Icon, title, value, change, color = 'cyan' }) {
  const colors = {
    cyan: 'from-cyan-500 to-cyan-600 border-cyan-500',
    purple: 'from-purple-500 to-purple-600 border-purple-500',
    blue: 'from-blue-500 to-blue-600 border-blue-500',
    pink: 'from-pink-500 to-pink-600 border-pink-500'
  };

  return (
    <div className={`bg-gradient-to-br ${colors[color]} p-1 rounded-xl`}>
      <div className="bg-gray-800 rounded-xl p-6 h-full">
        <div className="flex items-start justify-between mb-4">
          <div className="p-2 bg-gray-700 rounded-lg">
            <Icon className="w-6 h-6 text-gray-300" />
          </div>
          {change && (
            <span className="text-xs px-2 py-1 bg-green-500 bg-opacity-20 text-green-400 rounded">
              {change}
            </span>
          )}
        </div>
        <h3 className="text-gray-400 text-sm font-medium mb-2">{title}</h3>
        <p className="text-3xl font-bold text-white">{value}</p>
      </div>
    </div>
  );
}

export default AnalyticsCard;
