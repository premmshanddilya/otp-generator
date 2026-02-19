import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: "",
    phoneNumber: "",
    email: "",
    password: "",
  });

  const [showPopup, setShowPopup] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(
        "http://localhost:5000/api/auth/register",
        form
      );

      localStorage.setItem("verifyEmail", form.email);
      localStorage.setItem("userName", form.fullName);

      // 🔥 SHOW POPUP
      setShowPopup(true);

      // 2 sec baad verify page
      setTimeout(() => {
        navigate("/verify");
      }, 2000);

    } catch (error) {
      alert(error.response?.data?.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 relative">

      {/* ✅ POPUP */}
      {showPopup && (
        <div className="absolute top-5 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg">
          OTP sent to {form.email}
        </div>
      )}

      <div className="bg-white shadow-xl rounded-2xl p-8 w-96">
        <h2 className="text-2xl font-bold text-center mb-6">
          Create Account
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            placeholder="Full Name"
            className="w-full border p-3 rounded-lg"
            onChange={(e) =>
              setForm({ ...form, fullName: e.target.value })
            }
          />

          <input
            placeholder="Phone"
            className="w-full border p-3 rounded-lg"
            onChange={(e) =>
              setForm({ ...form, phoneNumber: e.target.value })
            }
          />

          <input
            placeholder="Email"
            className="w-full border p-3 rounded-lg"
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full border p-3 rounded-lg"
            onChange={(e) =>
              setForm({ ...form, password: e.target.value })
            }
          />

          <button className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 transition cursor-pointer">
            Register
          </button>
        </form>
      </div>
    </div>
  );
}

export default Register;
