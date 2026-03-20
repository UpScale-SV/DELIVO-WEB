import React from "react";
import "./CreateDelivery.css";
import deliveryImg from "./assets/CreateDelivery.jpg";

function CreateDelivery() {
  return (
    <>
      <nav className="navbar">
        <div className="logo">
          De<span>livo</span>
        </div>

        <div className="nav-links">
          <a href="#">Home</a>
          <a href="#">Track Package</a>
          <a href="#">Our Services</a>
          <a href="#">Contact</a>
        </div>

        <div className="nav-actions">
          <button className="btn-outline">New Shipment</button>
          <div className="user-profile">👤</div>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-text">
          <h1>
            Send anything,<br />Anywhere, Anytime.
          </h1>

          <p>
            Reliable logistics for your parcels, documents, and heavy cargo.
            Track your shipment in real-time.
          </p>

          <div className="tracking-box">
            <input
              type="text"
              placeholder="Enter Tracking ID (e.g., TRK-990)"
            />
            <button>Track</button>
          </div>
        </div>

        <div className="hero-image-placeholder">
          <img src={deliveryImg} alt="Delivery Scooter" />
        </div>
      </section>

      <section className="services-section">
        <h2 className="section-title">What would you like to send?</h2>

        <div className="cards-container">
          <div className="card">
            <div className="icon-box">📦</div>
            <h3>Standard Parcel</h3>
            <p>
              Small to medium boxes. Perfect for e-commerce returns or gifts.
            </p>
          </div>

          <div className="card">
            <div className="icon-box">📄</div>
            <h3>Documents</h3>
            <p>
              Secure delivery for confidential papers, contracts, and files.
            </p>
          </div>

          <div className="card">
            <div className="icon-box">🛋️</div>
            <h3>Heavy Cargo</h3>
            <p>
              Furniture, electronics, and bulk items requiring a truck.
            </p>
          </div>

          <div className="card">
            <div className="icon-box">⚡</div>
            <h3>Express</h3>
            <p>
              Same-day delivery within the city limits for urgent items.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

export default CreateDelivery;