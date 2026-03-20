import React from "react";
import "./COMPLETEDELIVERY.css"; // adjust path if needed

function CompleteDelivery() {
  const handleComplete = () => {
    alert("Payment Released! Redirecting to Dashboard...");
    window.location.href = "/dashboard";
  };

  return (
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
  );
}

export default CompleteDelivery;