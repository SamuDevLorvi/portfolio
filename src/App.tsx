import { Navbar } from "./components/navbar/Navbar";
import { Hero } from "./components/hero/Hero";
import { About } from "./components/about/About";
import { Services } from "./components/services/Services";
import { Contact } from "./components/contact/Contact";
import { Projects } from "./components/projects/Projects";
import { Footer } from "./components/footer/Footer";
import { ScrollToTop } from "./components/scroll/ScrollToTop";

function App() {
     return (
          <>
               <Navbar />
               <main>
                    <Hero />
                    <About />
                    <Services />
                    <Projects />
                    <Contact />
               </main>
               <Footer />
               <ScrollToTop />
          </>
     );
}

export default App;
