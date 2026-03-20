import "./RegisterPage.css";

function RegisterPage() {
  return (
    <div className="register-container">
      <div className="register-box">
        <h2>Get started</h2>

        <div className="signin">
          <p className="subtitle">
            Already a member? <a href="./LoginPage.jsx">Sign in</a>
          </p>
        </div>

        <label htmlFor="First_name">First Name</label>
        <input type="text" name="First name" placeholder="Enter first name" />

        <label htmlFor="Last_name">Last Name</label>
        <input type="text" name="Last name" placeholder="Enter last name" />

        <label htmlFor="Email">Email</label>
        <input type="text" name="Email" placeholder="abc123@gmail.com" />

        <label htmlFor="Password">Password</label>
        <input type="password" name="Password" placeholder="Enter your Password" />

        <button>Sign up</button>
      </div>

      <div className="image-box"></div>
    </div>
  );
}

export default RegisterPage;