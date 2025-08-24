import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import LoginPageBGImage from "../assets/images/Illustration.png";
import accountCircle from "../assets/icons/account_circle.svg";
import facebookIcon from "../assets/icons/facebook-icon.svg";
import googleIcon from "../assets/icons/google-icon.svg";
import KeyIcon from "../assets/icons/key.svg";
import VisibilityIcon from "../assets/icons/visibility.svg";
import mailIcon from "../assets/icons/mail.svg";

import {
  isAuthenticated,
  setAuthData,
  validateEmail,
  validatePassword,
  validateUsername,
} from "../utils/auth";

const LoginPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    rememberMe: false,
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // Check if user is already authenticated when component mounts
  useEffect(() => {
    if (isAuthenticated()) {
      // If already logged in, redirect to home page
      navigate("/home", { replace: true });
    }
  }, [navigate]);

  const validateForm = () => {
    const newErrors = {};

    // Username validation - must be exactly "emilys"
    if (!formData.username) {
      newErrors.username = "Username is required";
    } else if (!validateUsername(formData.username)) {
      newErrors.username = 'Username must be "emilys"';
    }

    // Email validation - must follow proper format
    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!validateEmail(formData.email)) {
      newErrors.email =
        "Please enter a valid email format (e.g., example@gmail.com)";
    }

    // Password validation - minimum 8 characters
    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (!validatePassword(formData.password)) {
      newErrors.password = "Password must contain a minimum of 8 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    // Validate form before submitting
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    try {
      console.log(formData);
      // Send login credentials to API as specified in requirements
      const response = await fetch("https://dummyjson.com/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: formData.username,
          password: formData.password,
          expiresInMins: 30, // optional as specified
        }),
      });

      const data = await response.json();

      if (response.ok) {
        // Store authentication token and user data in localStorage as required
        setAuthData(data.token, data);

        // Redirect to home page in logged-in state
        navigate("/home", { replace: true });
      } else {
        setErrors({
          general:
            data.message || "Login failed. Please check your credentials.",
        });
      }
    } catch (error) {
      setErrors({ general: "Network error. Please try again." });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Left Side - Illustration */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br items-center justify-center p-8">
        <div className="max-w-3xl text-center">
          <div className="mb-8">
            <img
              src={LoginPageBGImage}
              alt="Login Illustration"
              className="w-full h-auto"
            />
          </div>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="w-full lg:w-3/4 flex items-center justify-center p-8">
        <div className="max-w-2xl w-full">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-900">Welcome to</h1>
              <h2 className="text-3xl font-bold text-primary  text-transparent">
                Unstop
              </h2>
            </div>

            {/* Social Login Buttons (no action required as per spec) */}
            <div className="space-y-3 mb-6">
              <button
                type="button"
                className="w-full flex items-center justify-center px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors font-medium"
              >
                <img src={googleIcon} alt="Google" className="w-10 h-10 mr-3" />
                Login with Google
              </button>
              <button
                type="button"
                className="w-full flex items-center justify-center px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors font-medium"
              >
                <img
                  src={facebookIcon}
                  alt="Facebook"
                  className="w-10 h-10 mr-3"
                />
                Login with Facebook
              </button>
            </div>

            <div className="relative flex items-center justify-center mb-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300"></div>
              </div>
              <div className="relative bg-white px-4 text-sm text-gray-500">
                OR
              </div>
            </div>

            {/* Login Form */}
            <form onSubmit={handleLogin}>
              {errors.general && (
                <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg">
                  {errors.general}
                </div>
              )}

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    User name
                  </label>
                  <div className="relative">
                    <img
                      src={accountCircle}
                      alt="User"
                      className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5"
                    />
                    <input
                      type="text"
                      name="username"
                      value={formData.username}
                      onChange={handleInputChange}
                      placeholder="username"
                      className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 ${
                        errors.username ? "border-red-500" : "border-gray-300"
                      }`}
                    />
                  </div>
                  {errors.username && (
                    <p className="mt-1 text-sm text-red-600">
                      {errors.username}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email
                  </label>
                  <div className="relative">
                    <img
                      src={mailIcon}
                      alt="Email"
                      className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5"
                    />
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="username@gmail.com"
                      className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 ${
                        errors.email ? "border-red-500" : "border-gray-300"
                      }`}
                    />
                  </div>
                  {errors.email && (
                    <p className="mt-1 text-sm text-red-600">{errors.email}</p>
                  )}
                </div>

                {/* Password Field with proper placeholder and icon */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Password
                  </label>
                  <div className="relative">
                    <img
                      src={KeyIcon}
                      alt="Password"
                      className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5"
                    />
                    <input
                      type={showPassword ? "text" : "password"}
                      name="password"
                      value={formData.password}
                      onChange={handleInputChange}
                      placeholder="••••••••••"
                      className={`w-full pl-10 pr-12 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 ${
                        errors.password ? "border-red-500" : "border-gray-300"
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                    >
                      {showPassword ? (
                        <img
                          src={VisibilityIcon}
                          alt="Hide"
                          className="w-5 h-5"
                        />
                      ) : (
                        <img
                          src={VisibilityIcon}
                          alt="Show"
                          className="w-5 h-5"
                        />
                      )}
                    </button>
                  </div>
                  {errors.password && (
                    <p className="mt-1 text-sm text-red-600">
                      {errors.password}
                    </p>
                  )}
                </div>

                <div className="flex items-center justify-between">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      name="rememberMe"
                      checked={formData.rememberMe}
                      onChange={handleInputChange}
                      className="rounded border-gray-300 text-purple-600 focus:ring-purple-500"
                    />
                    <span className="ml-2 text-sm text-gray-600">
                      Remember me
                    </span>
                  </label>
                  {/* Forgot Password link (no action required as per spec) */}
                  <button
                    type="button"
                    className="text-sm text-primary font-small"
                  >
                    Forgot Password?
                  </button>
                </div>

                {/* Login Button styled according to design */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-primary text-white py-3 px-4 rounded-lg "
                >
                  {isLoading ? "Logging in..." : "Login"}
                </button>
              </div>

              {/* Register link for new users (no action required as per spec) */}
              <div className="mt-6 text-center">
                <span className="text-gray-600">Don't have an account? </span>
                <button type="button" className="text-primary font-medium">
                  Register
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
