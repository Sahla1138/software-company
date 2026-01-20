import { BrowserRouter,Routes, Route } from "react-router-dom";
import Layout from "./components/layout/Layout";
import Projects from "./pages/Projects";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import GoToTop from "./components/common/GoToTop";
import ScrollTop from "./components/common/ScrollTop";


export default function App() {
  return (
    <>
    <ScrollTop/>
      <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <GoToTop />
    </Layout>
    </>
  
  );
}
