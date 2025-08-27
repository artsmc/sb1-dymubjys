import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import { Sidebar } from './components/layout/Sidebar';
import { MobileNav } from './components/layout/MobileNav';
import { AIAssistant } from './components/ai/AIAssistant';

// Import all pages
import { Dashboard } from './components/pages/Dashboard';
import { Bills } from './components/pages/Bills';
import { Payments } from './components/pages/Payments';
import { NewPayment } from './components/pages/NewPayment';
import { AllPayments } from './components/pages/AllPayments';
import { Vendors } from './components/pages/Vendors';
import { AddVendor } from './components/pages/AddVendor';
import { AllVendors } from './components/pages/AllVendors';
import { Cards } from './components/pages/Cards';
import { RequestCard } from './components/pages/RequestCard';
import { Insights } from './components/pages/Insights';
import { Settings } from './components/pages/Settings';

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [aiAssistantOpen, setAiAssistantOpen] = useState(false);

  // Listen for AI Assistant events
  useEffect(() => {
    const handleOpenAI = () => setAiAssistantOpen(true);
    window.addEventListener('openAIAssistant', handleOpenAI);
    return () => window.removeEventListener('openAIAssistant', handleOpenAI);
  }, []);

  return (
    <ThemeProvider>
      <Router>
        <div className="min-h-screen bg-slate-50 transition-colors duration-200">
          <div className="flex h-screen">
            {/* Desktop Sidebar */}
            <div className="hidden lg:flex lg:flex-shrink-0">
              <div className="sidebar-container flex flex-col w-72 transition-all duration-200">
                <div className="flex flex-col flex-grow bg-white border-r border-slate-200 overflow-y-auto transition-colors duration-200">
                  <Sidebar />
                </div>
              </div>
            </div>

            {/* Main Content */}
            <div className="flex flex-col flex-1 overflow-hidden">
              {/* Mobile Navigation */}
              <MobileNav 
                sidebarOpen={sidebarOpen}
                setSidebarOpen={setSidebarOpen}
                onAIAssistant={() => setAiAssistantOpen(true)}
              />

              {/* Page Content */}
              <main className="flex-1 overflow-y-auto">
                <Routes>
                  <Route path="/" element={<Dashboard />} />
                  <Route path="/bills" element={<Bills />} />
                  <Route path="/payments" element={<Payments />} />
                  <Route path="/payments/new" element={<NewPayment />} />
                  <Route path="/payments/all" element={<AllPayments />} />
                  <Route path="/vendors" element={<Vendors />} />
                  <Route path="/vendors/add" element={<AddVendor />} />
                  <Route path="/vendors/all" element={<AllVendors />} />
                  <Route path="/cards" element={<Cards />} />
                  <Route path="/cards/request" element={<RequestCard />} />
                  <Route path="/insights" element={<Insights />} />
                  <Route path="/settings" element={<Settings />} />
                </Routes>
              </main>
            </div>
          </div>

          {/* AI Assistant */}
          <AIAssistant 
            isOpen={aiAssistantOpen}
            onClose={() => setAiAssistantOpen(false)}
            webhookUrl="https://api.bundlpay.com/webhook/ai-chat"
          />
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;