import React from "react";
import { Routes, Route } from "react-router"; 
import Layout from "../Components/Layout";
import Main from "./Main";
import BlogSection from "./Blog";
import About from "./About";
import Packages from "./Packages";
import Contact from "./Contact";
import EnquiryForm from "./Enquiry";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route path="" element={<Main />} />
        <Route path="/blog" element={<BlogSection />} />
         <Route path="/about" element={<About />} />
        <Route path="/packages" element={<Packages />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/enquiry" element={<EnquiryForm />} />

      </Route>
    </Routes>
  );
}

export default App;
