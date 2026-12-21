

import { Routes, Route } from "react-router-dom";

import Homepage from "../Pages/Homepage";
import Aboutpage from "../Pages/Aboutpage";
import TermsPage from "../Pages/TermsPage";
import PrivacyPage from "../Pages/PrivacyPage";
import FAQPage from "../Pages/FAQPage";
import ContactPage from "../Pages/ContactPage";
import CartPage from "../Pages/CartPage";
import CheckoutPage from "../Pages/CheckoutPage";
import LoginPage from "../Pages/LoginPage";
import SignupPage from "../Pages/SignupPage";
import ForgotPasswordPage from "../Pages/ForgotPasswordPage";
import ProductsPage from "../Pages/ProductsPage";
function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Homepage />} />
      <Route path="/about" element={<Aboutpage />} />
      <Route path="/terms" element={<TermsPage />} />
      <Route path="/privacy" element={<PrivacyPage />} />
      <Route path="/faq" element={<FAQPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/cart" element={<CartPage />} />
      <Route path="/checkout" element={<CheckoutPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/products" element={<ProductsPage />} />
    </Routes>
  );
}

export default AppRoutes;
