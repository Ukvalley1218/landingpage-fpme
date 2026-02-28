import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import Landing_page from "./landingpage";
import CheckoutPage from "./pages/CheckoutTest";
import SuccessPage from "./pages/SuccessPage";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsAndConditions from "./pages/TermsAndConditions";
import ReturnPolicy from "./pages/ReturnPolicy";
import ShippingPolicy from "./pages/ShippingPolicy";
import CookiePolicy from "./pages/CookiePolicy";
import PaymentPolicy from "./pages/PaymentPolicy";
import CenterOffPopup from './CenterOffPopup'
import RecentPurchasePopup from './RecentPurchasePopup'
const App = () => {
  return (
      <Routes>
        {/* Default route */}
        <Route path="/books/fpme/" element={
          <div>
            <CenterOffPopup />
            <RecentPurchasePopup />
          <Landing_page />
          </div>} />
        <Route path="/books/fpme/checkout" element={<CheckoutPage />} />
        <Route path="/success" element={<SuccessPage />} />
        <Route path="/books/fpme/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/books/fpme/terms" element={<TermsAndConditions />} />
        <Route path="/books/fpme/return-policy" element={<ReturnPolicy />} />
        <Route
          path="/books/fpme/shipping-policy"
          element={<ShippingPolicy />}
        />
        <Route
          path="/books/fpme/payment-policy"
          element={<PaymentPolicy />}
        />
        <Route
          path="/books/fpme/cookie-policy"
          element={<CookiePolicy />}
        />
      </Routes>
  );
};

export default App;
