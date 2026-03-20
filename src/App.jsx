import { useState } from 'react'
import './App.css'
import RegisterPage from './RegisterPage'
import LoginPage from './LoginPage'
import CreateDelivery from "./CreateDelivery";
import CourierDashboard from './CourierDashboard';
import ActiveDelivery from './ActiveDelivery';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <RegisterPage/>
        <LoginPage />
        <CourierDashboard/>
        <CompleteDelivery/>
        <ActiveDelivery/>
        <CreateDelivery/>
      </div>

    </>
  )
}

export default App;