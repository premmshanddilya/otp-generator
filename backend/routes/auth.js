import express from "express";
import bcrypt from "bcryptjs";
import User from "../model/user.model.js";
import { generateOTP } from "../utils/generateOtp.js";
import { Resend } from "resend";

const router = express.Router();

// Make sure dotenv is loaded in server.js

// ================= REGISTER =================
router.post("/register", async (req, res) => {
  try {
    console.log("Register route hit");

    if (!process.env.RESEND_API_KEY) {
      return res.status(500).json({ message: "RESEND API KEY Missing" });
    }

const resend = new Resend(process.env.RESEND_API_KEY);
    const { fullName, phoneNumber, email, password } = req.body;

    if (!fullName || !phoneNumber || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const otp = generateOTP();
    const otpExpiry = new Date(Date.now() + 5 * 60 * 1000); // 5 min

    console.log("Generated OTP:", otp);

    await User.create({
      fullName,
      phoneNumber,
      email,
      password: hashedPassword,
      otp,
      otpExpiry,
    });

    // 🔥 IMPORTANT: use resend test email
    const response = await resend.emails.send({
      from: "onboarding@resend.dev",  // ✅ testing sender
      to: email,
      subject: "Your OTP Code",
      html: `
        <div style="font-family:Arial">
          <h2>Your OTP: ${otp}</h2>
          <p>This OTP is valid for 5 minutes.</p>
        </div>
      `,
    });

    console.log("Resend response:", response);

    res.json({ message: "OTP Sent Successfully" });

  } catch (error) {
    console.error("Register Error:", error);
    res.status(500).json({ message: error.message });
  }
});

// ================= VERIFY OTP =================
router.post("/verify-otp", async (req, res) => {
  try {
    const { email, otp } = req.body;

    const user = await User.findOne({ email });

    if (!user)
      return res.status(400).json({ message: "User not found" });

    if (user.otp !== otp)
      return res.status(400).json({ message: "Invalid OTP" });

    if (user.otpExpiry < new Date())
      return res.status(400).json({ message: "OTP expired" });

    user.isVerified = true;
    user.otp = null;
    user.otpExpiry = null;

    await user.save();

    res.json({ message: "User Verified Successfully" });

  } catch (error) {
    console.error("Verify Error:", error);
    res.status(500).json({ message: error.message });
  }
});

// ================= LOGIN =================
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user)
      return res.status(400).json({ message: "User not found" });

    if (!user.isVerified)
      return res.status(400).json({ message: "Please verify OTP first" });

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch)
      return res.status(400).json({ message: "Invalid credentials" });

    res.json({ message: "Login Successful" });

  } catch (error) {
    console.error("Login Error:", error);
    res.status(500).json({ message: error.message });
  }
});

export default router;
