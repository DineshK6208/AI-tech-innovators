import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { InsightChatbot } from './components/InsightChatbot';
import { NaturalQuery } from './components/NaturalQuery';
import { PredictiveAnalytics } from './components/PredictiveAnalytics';
import { ReportGenerator } from './components/ReportGenerator';
import { TwitterInsights } from './components/TwitterInsights';
import { Settings } from './components/Settings';
import { LoginPage } from './components/LoginPage';
import { ActiveView } from './types';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [isAuthLoading, setIsAuthLoading] = useState<boolean>(true);
  const [activeView, setActiveView] = useState<ActiveView>(ActiveView.Dashboard);

  useEffect(() => {
    // Simulate checking for an existing session
    const loggedIn = localStorage.getItem('isAuthenticated') === 'true';
    const email = localStorage.getItem('userEmail');
    setTimeout(() => {
        setIsAuthenticated(loggedIn);
        if (loggedIn && email) {
            setUserEmail(email);
        }
        setIsAuthLoading(false);
    }, 500);
  }, []);

  const handleLogin = (email: string) => {
    localStorage.setItem('isAuthenticated', 'true');
    localStorage.setItem('userEmail', email);
    setIsAuthenticated(true);
    setUserEmail(email);
  };

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('userEmail');
    setIsAuthenticated(false);
    setUserEmail(null);
    setActiveView(ActiveView.Dashboard); // Reset view on logout
  };

  const renderContent = () => {
    switch (activeView) {
      case ActiveView.Dashboard:
        return <Dashboard />;
      case ActiveView.Chatbot:
        return <InsightChatbot />;
      case ActiveView.NaturalQuery:
        return <NaturalQuery />;
      case ActiveView.PredictiveAnalytics:
        return <PredictiveAnalytics />;
      case ActiveView.ReportGenerator:
        return <ReportGenerator />;
      case ActiveView.TwitterInsights:
        return <TwitterInsights setActiveView={setActiveView} />;
      case ActiveView.Settings:
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };
  
  if (isAuthLoading) {
    return (
        <div className="flex items-center justify-center h-screen bg-slate-900">
            {/* You can add a spinner here if you want */}
        </div>
    );
  }

  if (!isAuthenticated) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <div className="flex h-screen bg-slate-900 font-sans">
      <Sidebar activeView={activeView} setActiveView={setActiveView} onLogout={handleLogout} userEmail={userEmail} />
      <main className="flex-1 flex flex-col overflow-hidden">
        <Header activeView={activeView} />
        <div className="flex-1 overflow-y-auto p-6 lg:p-8 bg-slate-900">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;