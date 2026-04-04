import React, { useEffect } from "react";
import "./ActiveDelivery.css";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { useNavigate } from "react-router-dom";

// ✅ FIX marker icon issue (VERY IMPORTANT)
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

function ActiveDelivery() {
  const navigate = useNavigate();

  useEffect(() => {
    // Fix default icon issue
    delete L.Icon.Default.prototype._getIconUrl;

    L.Icon.Default.mergeOptions({
      iconUrl: markerIcon,
      shadowUrl: markerShadow,
    });

    // Initialize map
    const map = L.map("map").setView([18.5204, 73.8567], 13);

    // Add tiles
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "© OpenStreetMap contributors",
    }).addTo(map);

    // Marker
    L.marker([18.5204, 73.8567])
      .addTo(map)
      .bindPopup("<b>Pickup Point</b><br>123 Sunshine Ave")
      .openPopup();

    return () => {
      map.remove();
    };
  }, []);

  const handleConfirm = () => {
    navigate("/complete"); // ✅ FIXED routing
  };

  return (
    <>
      <div className="active-container">
        <div className="map-view">
          <div id="map" style={{ height: "100%", width: "100%" }}></div>
        </div>
      </div>

      <div className="delivery-details">
        <div className="status-bar">
          <span className="pulse"></span> Current Task:{" "}
          <strong>Heading to Pickup</strong>
        </div>

        <div className="info-card">
          <div className="contact-row">
            <div>
              <p className="label">PICKUP FROM</p>
              <p className="address">123 Sunshine Ave</p>
            </div>
            <button className="icon-btn">📞</button>
          </div>

          <hr />

          <div className="item-summary">
            <span>📦 Standard Parcel</span>
            <span>ID: #TRK-990</span>
          </div>
        </div>

        <button className="btn-action" onClick={handleConfirm}>
          Confirm Pickup & Start Trip
        </button>

        <button className="btn-cancel">Report Issue</button>
      </div>
    </>
  );
}

export default ActiveDelivery;