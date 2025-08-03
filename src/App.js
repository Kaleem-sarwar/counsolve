import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./header/header";
import Banner from "./main/banner";
import ServiceStyles from "./main/serviceStyles";
import FunFactStyle from "./main/funFactStyle";
import CtsSection from "./main/ctsSection";
import Footer from "./footer/footer";
import NewStyle from "./main/newStyle";
import ClinetsStyles from "./main/clinetsStyles";
import Testimonials from "./main/testimonials";
import Subscribe from "./main/subscribe";
import Pricing from "./main/pricing";
import ChooseUs from "./main/chooseUs";
import Team from "./main/team";

import Home from "./header/pages/Home";
import About from "./header/pages/About";
import Services from "./header/pages/Services";

import "./assets/css/flaticon.css";
import "@fortawesome/fontawesome-free/css/all.min.css";

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
      </Routes>

      {/* These components show regardless of route. You can move them into route-specific pages if needed */}
      <Banner />
      <ServiceStyles />
      <FunFactStyle />
      <CtsSection />
      <Team />
      <ChooseUs />
      <Pricing />
      <Subscribe />
      <Testimonials />
      <ClinetsStyles />
      <NewStyle />

      <Footer />
    </BrowserRouter>
  );
}

export default App;
