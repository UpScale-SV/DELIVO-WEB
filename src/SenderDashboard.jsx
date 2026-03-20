import React from "react";
import "./SENDERDASHBORD.css"; // adjust path if needed

function SenderDashboard() {
  const handleNewShipment = () => {
    window.location.href = "/shipment";
  };

  return (
    <>
      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">
          De<span>livo</span>
        </div>

        <div className="nav-links">
          <a href="/create-delivery">Home</a>
          <a href="#" className="active">My Shipments</a>
          <a href="#">Support</a>
        </div>

        <div className="nav-actions">
          <button className="btn-new" onClick={handleNewShipment}>
            + New Shipment
          </button>
          <div className="user-profile">👤</div>
        </div>
      </nav>

      {/* Dashboard */}
      <div className="dashboard-container">
        <header className="dash-header">
          <h1>My Dashboard</h1>
          <p>Track and manage your outgoing parcels.</p>
        </header>

        {/* Stats */}
        <div className="stats-grid">
          <div className="stat-card">
            <span className="stat-value">05</span>
            <span className="stat-label">Total Sent</span>
          </div>

          <div className="stat-card">
            <span className="stat-value pulse-text">02</span>
            <span className="stat-label">In Transit</span>
          </div>

          <div className="stat-card">
            <span className="stat-value">03</span>
            <span className="stat-label">Delivered</span>
          </div>
        </div>

        {/* Table */}
        <div className="shipment-list">
          <h3>Recent Shipments</h3>

          <div className="table-responsive">
            <table>
              <thead>
                <tr>
                  <th>Tracking ID</th>
                  <th>Receiver</th>
                  <th>Status</th>
                  <th>Estimated Delivery</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                <tr>
                  <td><strong>#TRK-990</strong></td>
                  <td>Moonwalk Blvd</td>
                  <td>
                    <span className="status-tag transit">In Transit</span>
                  </td>
                  <td>Today, 5:00 PM</td>
                  <td>
                    <button className="btn-track">Track</button>
                  </td>
                </tr>

                <tr>
                  <td><strong>#TRK-845</strong></td>
                  <td>Sunshine Ave</td>
                  <td>
                    <span className="status-tag delivered">Delivered</span>
                  </td>
                  <td>Yesterday</td>
                  <td>
                    <button className="btn-track">Details</button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}

export default SenderDashboard;