import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import API from "../services/api";

function IdentityForm() {
  const navigate = useNavigate();
  const phone = useLocation().state?.phone;

  const [pan, setPan] = useState("");
  const [aadhaar, setAadhaar] = useState("");

  const submitIdentity = async () => {
    await API.post("/lead/identity", { phone, pan, aadhaar });
    navigate("/thankyou");
  };

  return (
    <div className="page-container">
      <div className="card">
        <h2>Identity Verification</h2>

        <input placeholder="PAN Number" onChange={(e) => setPan(e.target.value)} />
        <input
          placeholder="Aadhaar Number"
          onChange={(e) => setAadhaar(e.target.value)}
        />

        <button onClick={submitIdentity}>Submit</button>
      </div>
    </div>
  );
}

export default IdentityForm;
