import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function LeadForm() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    employmentType: "Salaried",
    loanType: "",
    phone: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submitForm = async () => {
    await API.post("/lead/create", form);
    await API.post("/lead/send-otp", { phone: form.phone });
    navigate("/otp", { state: { phone: form.phone } });
  };

  return (
    <div className="page-container">
      <div className="card">
        <h2>Apply for Loan</h2>

        <input name="name" placeholder="Full Name" onChange={handleChange} />

        <div className="radio-group">
          <label>
            <input
              type="radio"
              name="employmentType"
              value="Salaried"
              checked={form.employmentType === "Salaried"}
              onChange={handleChange}
            />
            Salaried
          </label>

          <label>
            <input
              type="radio"
              name="employmentType"
              value="Business"
              onChange={handleChange}
            />
            Business
          </label>
        </div>

        <select name="loanType" onChange={handleChange}>
          <option value="">Select Loan Type</option>
          <option value="Home Loan">Home Loan</option>
          <option value="Mortgage Loan">Mortgage Loan</option>
          <option value="Car Loan">Car Loan</option>
        </select>

        <input
          name="phone"
          placeholder="Phone Number"
          onChange={handleChange}
        />

        <button onClick={submitForm}>Submit</button>
      </div>
    </div>
  );
}

export default LeadForm;
