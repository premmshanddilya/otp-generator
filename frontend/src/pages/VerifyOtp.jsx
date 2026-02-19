import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function VerifyOtp() {
  const navigate = useNavigate();
  const [otp, setOtp] = useState("");

  const handleVerify = async () => {
    const email = localStorage.getItem("verifyEmail");

    try {
      await axios.post(
        "http://localhost:5000/api/auth/verify-otp",
        { email, otp }
      );

      navigate("/login");

    } catch (error) {
      alert(error.response?.data?.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white shadow-xl rounded-2xl p-8 w-96">
        <h2 className="text-2xl font-bold text-center mb-6">
          Enter OTP
        </h2>

        <input
          type="text"
          placeholder="Enter OTP"
          className="w-full border p-3 rounded-lg mb-4"
          onChange={(e) => setOtp(e.target.value)}
        />

        <button
          onClick={handleVerify}
          className="w-full bg-green-600 text-white p-3 rounded-lg hover:bg-green-700 transition cursor-pointer"
        >
          Verify OTP
        </button>
      </div>
    </div>
  );
}

export default VerifyOtp;
