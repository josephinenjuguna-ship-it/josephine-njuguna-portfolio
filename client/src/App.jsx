import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/NavBar";
import Home from "./pages/Home";
import ProjectDetails from "./pages/ProjectDetails";
import FeaturedProjects from "./components/FeaturedProjects";
import Skills from "./components/skills";
import Education from "./components/Education";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import About from "./components/About";
import AllProjects from "./components/AllProjects";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <Home />
              <About />
              <FeaturedProjects />
              <AllProjects />
              <Skills />
              <Education />
              <Experience />
              <Contact />
            </>
          }
        />

        <Route
          path="/projects/:id"
          element={<ProjectDetails />}
        />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;