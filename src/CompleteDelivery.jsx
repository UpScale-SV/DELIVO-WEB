import React from "react";
import "./CompleteDelivery.css";
import { useNavigate } from "react-router-dom";

function CompleteDelivery() {
  const navigate = useNavigate();

  const handleComplete = () => {
    alert("Payment Released! Redirecting to Dashboard...");
    navigate("/"); // ✅ FIXED (React routing)
  };

  return (
    <div className="completion-wrapper">
      <div className="completion-container">
        <div className="success-icon">✅</div>

        <h2>Arrived at Destination!</h2>
        <p className="subtitle">
          Please complete the steps below to finish the delivery.
        </p>

        <div className="task-box">
          {/* Upload Section */}
          <div className="upload-zone">
            <span>📸 Take Photo of Parcel</span>
            <input type="file" accept="image/*" capture="camera" />
          </div>

          {/* Signature Section */}
          <div className="signature-zone">
            <p>Recipient Signature</p>
            <div className="sig-pad">Sign Here</div>
          </div>
        </div>

        {/* Earnings */}
        <div className="earnings-summary">
          <p>Trip Earnings</p>
          <h1>$18.50</h1>
        </div>

        {/* Button */}
        <button className="btn-complete" onClick={handleComplete}>
          Complete & Collect Payment
        </button>
      </div>
    </div>
  );
}

export default CompleteDelivery;