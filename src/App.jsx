import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import MainPage from "./pages/MainPage";
import Blogs from "./pages/Blogs";
import Portfolio from "./pages/Portfolio";
import Contact from "./pages/Contact";
import Images from "./pages/images";
import ServicePage from "./pages/ServicePage";
import JobListing from "./pages/JoinUs";
import About_Us from "./pages/AboutUs";
import Process from "./pages/Process";
import Client from "./pages/Client";
import Bindra from "./pages/Bindra";
import Navbar from "./components/common/Navbar";
import Footer from "./components/common/Footer";
import TopButton from "./components/common/Topbutton";
import ScrollToTop from "./components/common/routesScroll";
import WeOffer from "./pages/WhatWeOffer";
import ToolsAndTips from "./pages/ToolsTips";
import { useRef } from "react";

function App() {
  const contactSectionRef = useRef(null);
  
  const scrollToContact = () => {
    contactSectionRef.current?.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <Router>
      <Navbar />
      <TopButton />
      <ScrollToTop />
      <div className="min-h-screen flex flex-col justify-between">
        <div className="flex-grow">
          <Routes>
            <Route
              path="/"
              element={<MainPage scrollToContact={scrollToContact} />}
            />
            <Route path="/blogs" element={<Blogs />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route
              path="/contact-us"
              element={<Contact contactSectionRef={contactSectionRef} />}
            />
            <Route path="/images" element={<Images />} />
            <Route path="/services" element={<ServicePage />} />
            <Route path="/join-our-team" element={<JobListing />} />
            <Route
              path="/about-us"
              element={<About_Us scrollToContact={scrollToContact} />}
            />
            <Route path="/process" element={<Process />} />
            <Route path="/bindra-pradhan" element={<Bindra />} />
            <Route
              path="/valued-clients"
              element={<Client scrollToContact={scrollToContact} />}
            />
            <Route path="/what-we-offer" element={< WeOffer />} />
            <Route path="/tools-and-tips" element={< ToolsAndTips />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
