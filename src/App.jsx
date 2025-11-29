import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import AppLayout from './layout/AppLayout';
import Landing from './pages/Landing';
import USSDSimulator from './pages/USSDSimulator';
import Dashboard from './pages/Dashboard';
import AIEngine from './pages/AIEngine';
import SMSLogs from './pages/SMSLogs';
import APIPreview from './pages/APIPreview';
import './index.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<AppLayout />}>
          <Route index element={<Landing />} />
          <Route path="ussd" element={<USSDSimulator />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="ai-engine" element={<AIEngine />} />
          <Route path="sms-logs" element={<SMSLogs />} />
          <Route path="api-preview" element={<APIPreview />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
