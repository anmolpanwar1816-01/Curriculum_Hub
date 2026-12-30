import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Curriculum from './pages/Curriculum';
import Login from './pages/Login';
import Progress from './pages/Progress';
import Planner from './pages/Planner';
import Complaints from './pages/Complaints';
import Faculty from './pages/Faculty';
import RoleDashboard from './pages/RoleDashboard';
import AIAssistant from './pages/AIAssistant';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/curriculum" element={<Curriculum />} />
        <Route path="/login" element={<Login />} />
        <Route path="/progress" element={<Progress />} />
        <Route path="/planner" element={<Planner />} />
        <Route path="/complaints" element={<Complaints />} />
        <Route path="/faculty" element={<Faculty />} />
        <Route path="/roles" element={<RoleDashboard />} />
        <Route path="/ai-assistant" element={<AIAssistant />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;