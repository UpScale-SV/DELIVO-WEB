import "./LoginPage.css";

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
              <label htmlFor="check" style={{ display: "inline", margin: 0 }}>
                Remember Me
              </label>
            </div>
            <a href="#">Forgot Password?</a>
          </div>

          <button type="button">Sign in</button>

          <div className="signup">
            Don't have an account? <a href="/register">Sign Up</a>
          </div>
        </form>
      </div>

      <div className="image-box"></div>
    </div>
  );
}

export default LoginPage;