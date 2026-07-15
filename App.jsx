// Location: frontend/src/App.jsx
// Main App Component

import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useStore } from './store/authStore.js';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import Navbar from './components/Navbar.jsx';
import Sidebar from './components/Sidebar.jsx';
import Login from './pages/Login.jsx';
import Signup from './pages/Signup.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Analytics from './pages/Analytics.jsx';
import GraphVisualization from './pages/GraphVisualization.jsx';
import TrendingTopics from './pages/TrendingTopics.jsx';
import Settings from './pages/Settings.jsx';

function App() {
  const isAuthenticated = useStore((state) => state.isAuthenticated);
  const isSidebarOpen = useStore((state) => state.isSidebarOpen);

  return (
    <Router>
      {isAuthenticated ? (
        <div className="flex h-screen bg-gray-900">
          <Sidebar />
          <div className="flex-1 flex flex-col overflow-hidden">
            <Navbar />
            <main className="flex-1 overflow-y-auto bg-gradient-to-br from-gray-900 via-gray-800 to-black">
              <Routes>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/analytics" element={<Analytics />} />
                <Route path="/graph" element={<GraphVisualization />} />
                <Route path="/trending" element={<TrendingTopics />} />
                <Route path="/settings" element={<Settings />} />
                <Route path="/" element={<Navigate to="/dashboard" />} />
              </Routes>
            </main>
          </div>
        </div>
      ) : (
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      )}
    </Router>
  );
}

export default App;
