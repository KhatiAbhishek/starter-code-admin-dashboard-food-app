
import React, { useState } from 'react'
import Login from "../src/pages/auth/Login";
import { colors } from "../src/config/colors";
import Sidebar from "../src/components/Sidebar";
import Topbar from './components/Topbar';
import Dashboard from './pages/dashboard/Dashboard';


export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentPage('dashboard');
  };
  
  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />;
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />;
      case 'meal-category':
        return <PlaceholderPage title="Meal Category" description="Meal Category management page" />;
      case 'tax':
        return <PlaceholderPage title="Tax" description="Tax management page" />;
      case 'coupon':
        return <PlaceholderPage title="Coupon" description="Coupon management page" />;
      case 'tags':
        return <PlaceholderPage title="Tags" description="Tags management page" />;
      case 'kitchens':
        return <PlaceholderPage title="Kitchens" description="Kitchen list page" />;
      case 'users':
        return <PlaceholderPage title="Users" description="User list page" />;
      case 'support':
        return <PlaceholderPage title="Support" description="Support tickets page" />;
      default:
        return <Dashboard />;
    }
  };  
  function PlaceholderPage({ title, description }) {
  return (
    <div className="p-6 rounded-lg shadow-sm" style={{ backgroundColor: colors.card }}>
      <h1 className="text-2xl font-bold mb-4" style={{ color: colors.textDark }}>{title}</h1>
      <p style={{ color: colors.textMedium }}>{description}</p>
    </div>
  );
}


  return (
    <div className="flex h-screen" style={{ backgroundColor: colors.background }}>
      <Sidebar 
        isOpen={sidebarOpen} 
        toggleSidebar={toggleSidebar}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        onLogout={handleLogout}
      />
      <div className="flex flex-col flex-1 overflow-hidden">
        <Topbar toggleSidebar={toggleSidebar} />
        <main className="flex-1 overflow-y-auto p-6">
          {renderPage()}
        </main>
      </div>
    </div>
  );
}