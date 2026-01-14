import React from "react";
import { Routes, Route, Outlet } from "react-router-dom";

import LandingPage from "./pages/LandingPage";

import Login from "./pages/AuthenticationPage/Login";
import Signup from "./pages/AuthenticationPage/Signup";
import ForgotPassword from "./pages/AuthenticationPage/ForgotPassword";
import ResetPassword from "./pages/AuthenticationPage/ResetPassword";
import VerifyOtp from "./pages/AuthenticationPage/Verify";

import SlotsPage from "./pages/SlotsPage";
import RatesPage from "./pages/RatesPage";
import ServicesPage from "./pages/ServicesPage";
import CancellationPage from "./pages/CancellationPage";
import BookingPage from "./pages/BookingPage";
import ConfirmPage from "./pages/ConfirmPage";
import SummaryPage from "./pages/SummaryPage";
import GuestPage from "./pages/GuestPage";
import Navbar from "./components/Navbar";
import PaymentsPage from "./pages/PaymentsPage";
import SuccessPage from "./pages/SuccessPage";


function DashboardLayout() {
  return (
    <>
      <Navbar />
      <Outlet />
    </>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<GuestPage />} />
      <Route path="/guest" element={<GuestPage />} />
        {/* Authentication Routes */}
        {/* if Authentication Routes wrapped to Dashboard, login pages can only acceess in dashboard area , it should be outside.
        flow should be , 
        1> Guest Routes
        2> Login Routes
        3> User Dashboard/Landing Routes
        */}
        <Route path="login" element={<Login />} />
        <Route path="signup" element={<Signup />} />
        <Route path="forgot-password" element={<ForgotPassword />} />
        <Route path="reset-password" element={<ResetPassword />} />
        <Route path="verify-otp" element={<VerifyOtp />} />

      <Route path="/dashboard" element={<DashboardLayout />}>

        {/* Main dashboard pages */}
        <Route index element={<LandingPage />} />
        <Route path="slots" element={<SlotsPage />} />
        <Route path="book" element={<BookingPage />} />
        <Route path="confirm" element={<ConfirmPage />} />
        <Route path="summary/:id" element={<SummaryPage />} />
        <Route path="rates" element={<RatesPage />} />
        <Route path="services" element={<ServicesPage />} />
        <Route path="cancellation" element={<CancellationPage />} />
        <Route path="payments" element={<PaymentsPage />} />
        <Route path="success/:id" element={<SuccessPage />} />
      </Route>
    </Routes>
  );
}


export default App;
