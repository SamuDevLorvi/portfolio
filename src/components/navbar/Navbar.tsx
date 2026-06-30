import { useEffect, useState } from "react";
import { FiDownload } from "react-icons/fi";
import "./Navbar.css";

const navLinks = [
     { id: "home", label: "Inicio" },
     { id: "about", label: "Sobre mí" },
     { id: "skills", label: "Tecnologías" },
     { id: "portfolio", label: "Proyectos" },
     { id: "contact", label: "Contáctame" },
];

export const Navbar = () => {
     const [scrolled, setScrolled] = useState(false);
     const [activeSection, setActiveSection] = useState("home");
     const [menuOpen, setMenuOpen] = useState(false);

     useEffect(() => {
          const handleScroll = () => {
               setScrolled(window.scrollY > 40);

               const sections = navLinks.map((link) =>
                    document.getElementById(link.id),
               );

               const scrollPosition = window.scrollY + 200;

               sections.forEach((section) => {
                    if (!section) return;

                    const sectionTop = section.offsetTop;
                    const sectionHeight = section.offsetHeight;

                    if (
                         scrollPosition >= sectionTop &&
                         scrollPosition < sectionTop + sectionHeight
                    ) {
                         setActiveSection(section.id);
                    }
               });
          };

          window.addEventListener("scroll", handleScroll);

          handleScroll();

          return () => window.removeEventListener("scroll", handleScroll);
     }, []);

     return (
          <>
               <header
                    className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}
               >
                    <div className="navbar__container">
                         <a
                              href="#home"
                              className="navbar__logo"
                              aria-label="Ir al inicio"
                         >
                              <span>SL</span>
                         </a>

                         <nav className="navbar__nav">
                              {navLinks.map((link) => (
                                   <a
                                        key={link.id}
                                        href={`#${link.id}`}
                                        className={
                                             activeSection === link.id
                                                  ? "active"
                                                  : ""
                                        }
                                   >
                                        {link.label}
                                   </a>
                              ))}
                         </nav>

                         <div className="navbar__right">
                              <a
                                   href="/Samuel_Lorente_CV.pdf"
                                   target="_blank"
                                   rel="noopener noreferrer"
                                   className="navbar__button"
                              >
                                   <FiDownload />
                                   Descargar CV
                              </a>

                              <button
                                   className="navbar__hamburger"
                                   onClick={() => setMenuOpen(true)}
                                   aria-label="Abrir menú"
                              >
                                   <span></span>
                                   <span></span>
                                   <span></span>
                              </button>
                         </div>
                    </div>
               </header>

               <div
                    className={`mobile-menu ${menuOpen ? "mobile-menu--open" : ""}`}
               >
                    <button
                         className="mobile-menu__close"
                         onClick={() => setMenuOpen(false)}
                         aria-label="Cerrar modal"
                    >
                         ×
                    </button>

                    <nav className="mobile-menu__nav">
                         {navLinks.map((link) => (
                              <a
                                   key={link.id}
                                   href={`#${link.id}`}
                                   className={
                                        activeSection === link.id
                                             ? "active"
                                             : ""
                                   }
                                   onClick={() => setMenuOpen(false)}
                              >
                                   {link.label}
                              </a>
                         ))}

                         <a
                              href="/Samuel_Lorente_CV.pdf"
                              download="Samuel-Lorente-Vicente-CV.pdf"
                              className="mobile-menu__cv"
                              onClick={() => setMenuOpen(false)}
                         >
                              <FiDownload />
                              Descargar CV (PDF)
                         </a>
                    </nav>
               </div>

               {menuOpen && (
                    <div
                         className="mobile-menu__overlay"
                         onClick={() => setMenuOpen(false)}
                    ></div>
               )}
          </>
     );
};
