import "./LoginPage.css";
import { Link } from "react-router-dom";

function LoginPage() {
  return (
    <div className="login-container">
      <div className="login-box">
        <div className="logo">
          De<span>livo</span>
        </div>

        <h2>Welcome Back</h2>
        <p className="subtitle">
          Sign in with your email address and password.
        </p>

        <form>
          <label htmlFor="Username">Username:</label>
          <input type="text" id="Username" placeholder="Enter Username" />

          <label htmlFor="Password">Password:</label>
          <input type="password" id="Password" placeholder="Enter Password" />

          <div className="options">
            <div className="remember-me">
              <input type="checkbox" id="check" defaultChecked />
              <label htmlFor="check" className="inline-label">
                Remember Me
              </label>
            </div>

            {/* Fixed: no invalid href */}
            <button type="button" className="link-btn">
              Forgot Password?
            </button>
          </div>

          {/* Fixed: submit type */}
          <button type="submit" className="login-btn">
            Sign in
          </button>

          <div className="signup">
            Don't have an account?
            <Link to="/register"> Sign Up</Link>
          </div>
        </form>
      </div>

      <div className="image-box"></div>
    </div>
  );
}

export default LoginPage;