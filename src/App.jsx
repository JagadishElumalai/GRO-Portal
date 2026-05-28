import { BrowserRouter,Routes,Route } from "react-router-dom";
import Home from "./pages/Home";
import LeadForm from "./pages/LeadForm";
import ThankYou from "./pages/ThankYou";
import OtpVerify from "./pages/OtpVerify";
import IdentityForm from "./pages/IdentityForm";

function App() {
  return (
    <BrowserRouter> 
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/apply" element={<LeadForm />} />
        <Route path="/otp" element={<OtpVerify />} />
        <Route path="/identity" element={<IdentityForm />} />
        <Route path="/thankyou" element={<ThankYou />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;