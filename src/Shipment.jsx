import React from "react";
import "./SHIPMENT.css"; // adjust path

function Shipment() {
  const handleSubmit = (e) => {
    e.preventDefault();
    window.location.href = "/dashboard";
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
        {/* Section 1 */}
        <div className="form-section">
          <h3>1. Delivery Route</h3>

          <div className="input-group">
            <label>Pickup Address (Where to pick)</label>
            <input
              type="text"
              placeholder="Enter street, city, or zip code"
              required
            />
          </div>

          <div className="input-group">
            <label>Destination Address (Where to reach)</label>
            <input
              type="text"
              placeholder="Enter recipient's full address"
              required
            />
          </div>
        </div>

        {/* Section 2 */}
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
              <input type="number" placeholder="e.g. 5" />
            </div>
          </div>
        </div>

        {/* Summary */}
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