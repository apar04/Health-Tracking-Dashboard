import { Link } from "react-router-dom";

const Signup = () => {
  return (
    <div className="auth-page">
      <h1>Signup</h1>
      <input type="text" placeholder="Full Name" />
      <input type="email" placeholder="Email" />
      <input type="password" placeholder="Password" />
      <button>Signup</button>
      <p>Already have an account? <Link to="/login">Login</Link></p>
    </div>
  );
};

export default Signup;
