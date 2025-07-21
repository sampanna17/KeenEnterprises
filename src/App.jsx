import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import MainPage from "./pages/MainPage";
import Blogs from "./pages/Blogs";
import Portfolio from "./pages/Portfolio";
import Contact from "./pages/Contact";
import Images from "./pages/images";
import ServicePage from "./pages/ServicePage";
import JobListing from "./pages/JoinUs";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MainPage />} />
        <Route path="/blogs" element={<Blogs />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/contact-us" element={<Contact />} />
        <Route path="/images" element={<Images />} />
        <Route path="/services" element={<ServicePage />} />
        <Route path="/join-our-team" element={<JobListing />} />
      </Routes>
    </Router>
  );
}

export default App;
