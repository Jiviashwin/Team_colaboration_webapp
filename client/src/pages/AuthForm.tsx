import React, { useState, ChangeEvent } from "react";
import "./AuthForm.css";
import axios, { AxiosResponse } from "axios";
import { useNavigate } from "react-router-dom";

interface FormData {
  name: string;
  email: string;
  password: string;
}

interface AuthResponse {
  token?: string;
  msg?: string;
}

const AuthForm: React.FC = () => {
  const [isSignup, setIsSignup] = useState<boolean>(false);
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    password: "",
  });

  const toggleForm = () => {
    setIsSignup(!isSignup);
  };

  const navigate = useNavigate();

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { type, value } = e.target;
    const field =
      type === "email"
        ? "email"
        : type === "password"
        ? "password"
        : "name";

    setFormData({ ...formData, [field]: value });
  };

  const handleSubmit = async () => {
    try {
      const url = isSignup
        ? "http://localhost:5000/api/auth/register"
        : "http://localhost:5000/api/auth/login";

      const payload = isSignup
        ? {
            name: formData.name,
            email: formData.email,
            password: formData.password,
          }
        : {
            email: formData.email,
            password: formData.password,
          };

      const res: AxiosResponse<AuthResponse> = await axios.post(url, payload);

      if (res.data.token) {
        localStorage.setItem("token", res.data.token);
        alert(`${isSignup ? "Registered" : "Logged in"} successfully ✅`);

        // Reset form
        setFormData({ name: "", email: "", password: "" });

        // Redirect to dashboard
        navigate("/dashboard", { replace: true });
      }
    } catch (err: any) {
      alert("Error: " + (err.response?.data?.msg || err.message));
    }
  };

  return (
    <div className="auth-page">
      <div className={`cont ${isSignup ? "s--signup" : ""}`}>
        {/* Login Form */}
        <div className="form sign-in">
          <h2>Login</h2>
          <label>
            <span>Email</span>
            <input
              type="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
            />
          </label>
          <label>
            <span>Password</span>
            <input
              type="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
            />
          </label>
          <button type="button" className="submit" onClick={handleSubmit}>
            Login
          </button>
        </div>

        {/* Overlay & Register Form */}
        <div className="sub-cont">
          <div className="img">
            <div className="img__text m--up">
              <h3>Don't have an account? Please Register!</h3>
            </div>
            <div className="img__text m--in">
              <h3>If you already have an account, just Login.</h3>
            </div>
            <div className="img__btn" onClick={toggleForm}>
              <span className="m--up">Register</span>
              <span className="m--in">Login</span>
            </div>
          </div>

          {/* Register Form */}
          <div className="form sign-up">
            <h2>Create your Account</h2>
            <label>
              <span>Name</span>
              <input
                type="text"
                placeholder="Your name"
                value={formData.name}
                onChange={handleChange}
              />
            </label>
            <label>
              <span>Email</span>
              <input
                type="email"
                placeholder="Your email"
                value={formData.email}
                onChange={handleChange}
              />
            </label>
            <label>
              <span>Password</span>
              <input
                type="password"
                placeholder="Create a password"
                value={formData.password}
                onChange={handleChange}
              />
            </label>
            <button type="button" className="submit" onClick={handleSubmit}>
              Register
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthForm;
