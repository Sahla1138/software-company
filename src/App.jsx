import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/layout/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";
import GoToTop from "./components/common/GoToTop";

export default function App() {
  return (

      <Layout>
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Home />
                <About />
                <Services />
                <Projects />
                <Contact />
              </>
            }
          />
        </Routes>

        <GoToTop />
      </Layout>
  );
}
