import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { auth } from "../firebase";
import { signInWithEmailAndPassword, signInWithPopup, GoogleAuthProvider, signOut } from "firebase/auth";

const Login: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate("/home");
    } catch (error: any) {
      setError(error.message);
    }
  };

  const handleGoogleLogin = async () => {
    setError(null);
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
      navigate("/home");
    } catch (error: any) {
      setError(error.message);
    }
  };

  const handleLogout = async () => {
    setError(null);
    try {
      await signOut(auth);
      navigate("/login"); // Redirect to login page after logout
    } catch (error: any) {
      setError(error.message);
    }
  };

  return (
    <div className="container">
      <div className="form-wrapper">
        <h1>Login</h1>
        <form onSubmit={handleLogin}>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            required
          />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            required
          />
          <button type="submit">Login</button>
        </form>
        <button onClick={handleGoogleLogin} className="google-login-button">
          Sign in with Google
        </button>
        <button onClick={handleLogout} className="logout-button">
          Logout
        </button>
        {error && <p className="error-message">{error}</p>}
        <p>
          Need an account? <Link to="/">Register</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;