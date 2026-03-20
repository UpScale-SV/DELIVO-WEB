import React from "react";
import "./COURIERDASHBBORD.css"; // adjust path

function CourierDashboard() {
  const handleAccept = () => {
    window.location.href = "/ACTIVEDELIVERY.html";
  };

  return (
    <div className="dashboard-container">
      <header className="dash-header">
        <h2>Available Deliveries</h2>

        <div className="status-toggle">
          <span>Online</span>
          <label className="switch">
            <input type="checkbox" defaultChecked />
            <span className="slider round"></span>
          </label>
        </div>
      </header>

      {/* Job Card 1 */}
      <div className="job-card">
        <div className="job-header">
          <span className="tag express">Express</span>
          <span className="price">$18.50</span>
        </div>

        <div className="job-body">
          <div className="route-info">
            <p><strong>Pick:</strong> 123 Sunshine Ave (2.4km away)</p>
            <p><strong>Reach:</strong> 456 Moonwalk Blvd (8.1km trip)</p>
          </div>

          <div className="item-desc">
            <p>📦 Standard Parcel • 2kg</p>
          </div>
        </div>

        <button onClick={handleAccept}>Accept</button>
      </div>

      {/* Job Card 2 */}
      <div className="job-card">
        <div className="job-header">
          <span className="tag cargo">Heavy Cargo</span>
          <span className="price">$45.00</span>
        </div>

        <div className="job-body">
          <div className="route-info">
            <p><strong>Pick:</strong> Industrial Port (5.0km away)</p>
            <p><strong>Reach:</strong> Downtown Warehouse (15.0km trip)</p>
          </div>

          <div className="item-desc">
            <p>🚛 Furniture • 120kg (Requires Truck)</p>
          </div>
        </div>

        <button onClick={handleAccept}>Accept</button>
      </div>
    </div>
  );
}

export default CourierDashboard;