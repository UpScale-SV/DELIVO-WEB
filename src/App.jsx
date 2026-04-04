import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import './App.css';

import RegisterPage from './RegisterPage';
import LoginPage from './LoginPage';
import CreateDelivery from "./CreateDelivery";
import CourierDashboard from './CourierDashboard';
import ActiveDelivery from './ActiveDelivery';
import CompleteDelivery from './CompleteDelivery';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/dashboard" element={<CourierDashboard />} />
        <Route path="/create" element={<CreateDelivery />} />
        <Route path="/active" element={<ActiveDelivery />} />
        <Route path="/complete" element={<CompleteDelivery />} />
      </Routes>
    </Router>
  );
}

export default App;