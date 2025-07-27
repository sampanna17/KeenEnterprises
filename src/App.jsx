import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import MainPage from "./pages/MainPage";
import Blogs from "./pages/Blogs";
import Portfolio from "./pages/Portfolio";
import Contact from "./pages/Contact";
import Images from "./pages/images";
import ServicePage from "./pages/ServicePage";
import JobListing from "./pages/JoinUs";
import AboutUs from "./pages/AboutUs";
import Process from "./pages/Process";
import Bindra from "./pages/Bindra";
import Navbar from "./components/common/Navbar";
import Footer from "./components/common/Footer";

function App() {
  return (
    <Router>
      <Navbar />
      <div className="min-h-screen flex flex-col justify-between">
        <div className="flex-grow">
          <Routes>
            <Route path="/" element={<MainPage />} />
            <Route path="/blogs" element={<Blogs />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/contact-us" element={<Contact />} />
            <Route path="/images" element={<Images />} />
            <Route path="/services" element={<ServicePage />} />
            <Route path="/join-our-team" element={<JobListing />} />
            <Route path="/about-us" element={<AboutUs />} />
            <Route path="/process" element={<Process />} />
            <Route path="/bindra-pradhan" element={<Bindra />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
