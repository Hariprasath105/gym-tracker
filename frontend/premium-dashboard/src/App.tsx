import { useState, useEffect } from 'react';
import { Sidebar } from './components/dashboard/Sidebar';
import { Navbar } from './components/dashboard/Navbar';
import { DashboardView } from './components/dashboard/DashboardView';
import { AttendanceCalendar } from './components/dashboard/AttendanceCalendar';
import { Analytics } from './components/dashboard/Analytics';
import { FloatingBackground } from './components/ui/FloatingBackground';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const [currentTab, setTab] = useState('Dashboard');
  const [userName, setUserName] = useState('User');

  useEffect(() => {
    // Auth Guard
    const userStr = localStorage.getItem('gymTrackerUser');
    if (!userStr) {
      // In a real app we would redirect via react-router, but since this might be served standalone:
      window.location.href = '/user-login.html';
      return;
    }
    try {
      const user = JSON.parse(userStr);
      setUserName(user.name || 'User');
    } catch (e) {
      window.location.href = '/user-login.html';
    }
  }, []);

  const renderContent = () => {
    switch (currentTab) {
      case 'Dashboard':
        return <DashboardView />;
      case 'Workouts':
        return (
          <div className="flex items-center justify-center min-h-[400px] text-gray-400">
            Workouts schedule view is ready for integration.
          </div>
        );
      case 'Attendance':
        return (
          <div className="max-w-3xl mx-auto">
            <AttendanceCalendar />
          </div>
        );
      case 'Progress':
        return (
          <div className="max-w-4xl mx-auto">
            <Analytics />
          </div>
        );
      case 'Achievements':
        return (
          <div className="flex items-center justify-center min-h-[400px] text-gray-400">
            Achievements milestones page is ready for integration.
          </div>
        );
      default:
        return <DashboardView />;
    }
  };

  return (
    <div className="relative min-h-screen flex bg-[#07070a] text-gray-100 overflow-x-hidden">
      {/* Premium background mesh & floating shapes */}
      <FloatingBackground />

      {/* Sidebar Navigation */}
      <Sidebar currentTab={currentTab} setTab={setTab} />

      {/* Main Area */}
      <div className="flex-1 flex flex-col min-w-0 min-h-screen">
        {/* Top Navbar */}
        <Navbar currentTab={currentTab} userName={userName} />

        {/* Dashboard Content Container */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 max-w-7xl mx-auto w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentTab}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}

export default App;
