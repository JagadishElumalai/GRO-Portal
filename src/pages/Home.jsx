import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="page-container">
      <div className="card">
        <h1>Loan Assistance Platform</h1>

        <p>
          Get hassle-free loans with minimal documentation and fast approval.
        </p>

        <h3>Our Achievements</h3>
        <ul>
          <li>10,000+ Happy Customers</li>
          <li>Trusted by Leading Banks</li>
          <li>Quick Loan Processing</li>
        </ul>

        <h3>Services</h3>
        <ul>
          <li>Home Loan</li>
          <li>Mortgage Loan</li>
          <li>Car Loan</li>
        </ul>

        <button onClick={() => navigate("/apply")}>
          Apply Now
        </button>
      </div>
    </div>
  );
}

export default Home;
