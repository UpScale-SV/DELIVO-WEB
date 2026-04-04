import "./RegisterPage.css";
import { Link } from "react-router-dom";

function RegisterPage() {
  return (
    <div className="register-container">
      <div className="register-box">
        <h2>Get started</h2>

        <p className="subtitle">
          Already a member? <Link to="/">Sign in</Link>
        </p>

        <form>
          <label htmlFor="firstName">First Name</label>
          <input
            type="text"
            id="firstName"
            placeholder="Enter first name"
          />

          <label htmlFor="lastName">Last Name</label>
          <input
            type="text"
            id="lastName"
            placeholder="Enter last name"
          />

          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            placeholder="abc123@gmail.com"
          />

          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            placeholder="Enter your Password"
          />

          <button type="submit">Sign up</button>
        </form>
      </div>

      <div className="image-box"></div>
    </div>
  );
}

export default RegisterPage;