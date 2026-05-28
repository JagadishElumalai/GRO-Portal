import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import API from "../services/api";

function OtpVerify() {
  const [otp, setOtp] = useState("");
  const navigate = useNavigate();
  const phone = useLocation().state?.phone;

  const verifyOtp = async () => {
    await API.post("/lead/verify-otp", { phone, otp });
    navigate("/identity", { state: { phone } });
  };

  return (
    <div className="page-container">
      <div className="card">
        <h2>OTP Verification</h2>

        <input
          placeholder="Enter OTP"
          onChange={(e) => setOtp(e.target.value)}
        />

        <button onClick={verifyOtp}>Verify OTP</button>
      </div>
    </div>
  );
}

export default OtpVerify;
