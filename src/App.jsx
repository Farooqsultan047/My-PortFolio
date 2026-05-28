import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/projects";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Services from "./components/Services";
import WhatsAppButton from "./components/WhatsAppButton";
import "./index.css";

function App (){
  return(
        <>
  <Navbar />
  <Hero />
  <About />
 <Skills />
  <Services />
  <Projects />
  <Contact />
  <Footer />
  <WhatsAppButton />
</>
  )
} export default App;