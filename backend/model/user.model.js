import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  fullName: String,
  phoneNumber: String,
  email: {
    type: String,
    unique: true
  },
  password: String,
  isVerified: {
    type: Boolean,
    default: false
  },
  otp: String,
  otpExpiry: Date
}, { timestamps: true });

export default mongoose.model("User", userSchema);
