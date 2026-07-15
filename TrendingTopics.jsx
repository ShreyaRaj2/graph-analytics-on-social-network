// Location: frontend/src/pages/TrendingTopics.jsx

import { TrendingUp } from 'lucide-react';

function TrendingTopics() {
  const trendingVideos = [
    { id: 1, title: 'Understanding AI in 2024', views: '2.5M', likes: '125K', engagement: 5.2 },
    { id: 2, title: 'Web Development Roadmap', views: '1.8M', likes: '90K', engagement: 5.0 },
    { id: 3, title: 'Python for Data Science', views: '1.5M', likes: '75K', engagement: 5.0 }
  ];

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white mb-2">Trending Topics</h1>
        <p className="text-gray-400">Popular content and emerging trends</p>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {trendingVideos.map((video) => (
          <div
            key={video.id}
            className="bg-gray-800 bg-opacity-50 border border-cyan-500 border-opacity-30 rounded-xl p-6 backdrop-blur-xl hover:border-cyan-400 transition"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h3 className="text-lg font-bold text-white mb-2">{video.title}</h3>
                <div className="flex gap-6 text-sm">
                  <span className="text-cyan-400">{video.views} views</span>
                  <span className="text-purple-400">{video.likes} likes</span>
                  <span className="text-blue-400">{video.engagement}% engagement</span>
                </div>
              </div>
              <TrendingUp className="w-6 h-6 text-green-400" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TrendingTopics;
