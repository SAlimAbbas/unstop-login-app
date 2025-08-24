import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getUserData, clearAuthData } from "../utils/auth";
import emilyAvatar from "../assets/images/emilys_avatar.jpg";

const HomePage = () => {
  const navigate = useNavigate();
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    // Get user data from localStorage
    const data = getUserData();
    if (data) {
      setUserData(data);
    }
  }, []);

  const handleLogout = () => {
    // Remove user data from localStorage and redirect to login page as required
    clearAuthData();

    // Redirect to login page
    navigate("/auth/login", { replace: true });
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="max-w-xs w-full">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-medium text-gray-900 mb-2">
            Welcome to
          </h1>
          <h2 className="text-3xl font-medium bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            Unstop
          </h2>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
          {userData && (
            <>
              <div className="mb-6">
                <div className="w-24 h-24 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <img
                    src={emilyAvatar}
                    alt="User Avatar"
                    className="w-full h-full rounded-full object-cover"
                  />
                </div>

                <h3 className="text-xl font-bold text-primary mb-1">
                  {userData.firstName} {userData.lastName}
                </h3>
                <p className="mb-1 font-medium">{userData.email}</p>
                <p className="text-sm font-medium">{userData.gender}</p>
              </div>

              <button
                onClick={handleLogout}
                className="w-full py-3 px-4 rounded-2xl bg-primary text-white font-medium"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default HomePage;
