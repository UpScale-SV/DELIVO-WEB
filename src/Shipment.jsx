import React from "react";
import { useNavigate } from "react-router-dom";
import "./Shipment.css";

function Shipment() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/dashboard");
  };

  return (
    <div className="container">
      <header>
        <h1 className="logo">
          DE<span>LIVO</span>
        </h1>
        <p>Ready to export? Fill in the details below.</p>
      </header>

      <form className="shipment-form" onSubmit={handleSubmit}>
        <div className="form-section">
          <h3>1. Delivery Route</h3>

          <div className="input-group">
            <label>Pickup Address</label>
            <input type="text" required />
          </div>

          <div className="input-group">
            <label>Destination Address</label>
            <input type="text" required />
          </div>
        </div>

        <div className="form-section">
          <h3>2. Shipment Details</h3>

          <div className="grid-2">
            <div className="input-group">
              <label>Package Type</label>
              <select>
                <option>Standard Parcel</option>
                <option>Documents</option>
                <option>Heavy Cargo</option>
                <option>Express</option>
              </select>
            </div>

            <div className="input-group">
              <label>Weight (kg)</label>
              <input type="number" />
            </div>
          </div>
        </div>

        <div className="summary-section">
          <div className="price-box">
            <span>Estimated Cost:</span>
            <strong>$25.00</strong>
          </div>

          <button type="submit">Post Shipment</button>
        </div>
      </form>
    </div>
  );
}

export default Shipment;