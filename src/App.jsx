import { BrowserRouter } from "react-router-dom";

import {
  About,
  Contact,
  Experience,
  Hero,
  MobileBar,
  Navbar,
  Products,
  ScrollToTop,
  StarsCanvas,
  Tech,
  Works,
} from "./components";

const App = () => {
  return (
    <BrowserRouter>
      {/* Redesigned sections (porcelain / ink system) */}
      <Navbar />
      <Hero />
      <Products />

      {/* Legacy sections, to be replaced one by one */}
      <div className="relative z-0 bg-primary">
        <About />
        <Experience />
        <Tech />
        <Works />
        <div className="relative z-0">
          <Contact />
          <StarsCanvas />
        </div>
      </div>

      <ScrollToTop />
      <MobileBar />
    </BrowserRouter>
  );
};

export default App;
