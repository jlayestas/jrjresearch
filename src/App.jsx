import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import CookieBanner from "./components/CookieBanner";
import Home from "./pages/Home";
import Join from "./pages/Join";
import AboutUs from "./pages/AboutUs";
import Services from "./pages/Services";
import ForResearchTeams from "./pages/ForResearchTeams";
import LegalPage from "./pages/LegalPage";
import DataRequest from "./pages/DataRequest";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/join" element={<Join />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/services" element={<Services />} />
        <Route path="/for-research-teams" element={<ForResearchTeams />} />
        <Route path="/privacy" element={<LegalPage type="privacy" />} />
        <Route path="/participant-terms" element={<LegalPage type="terms" />} />
        <Route path="/data-request" element={<DataRequest />} />
      </Routes>
      <Footer />
      <CookieBanner />
    </>
  );
}
