import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import CardSection from "./components/CardSection";
import VenueSection from "./components/VenueSection";
import { HowItWorks, Faq, Footer } from "./components/Closing";
import Contact from "./components/Contact";
import MobileBar from "./components/MobileBar";

const App = () => (
  <>
    <Navbar />
    <main>
      <Hero />
      <CardSection />
      <VenueSection />
      <HowItWorks />
      <Faq />
      <Contact />
    </main>
    <Footer />
    <MobileBar />
  </>
);

export default App;
