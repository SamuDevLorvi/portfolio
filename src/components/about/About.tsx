import { useState } from "react";
import { tabs } from "./about-data";
import "./About.css";

export const About = () => {
     const [activeTab, setActiveTab] = useState<keyof typeof tabs>("skills");

     return (
          <section id="about" className="about">
               <div className="about__container">
                    <div className="about__image-wrapper">
                         <img
                              src="/assets/hero-mobile.webp"
                              alt="Samuel Lorente"
                              loading="lazy"
                         />
                    </div>

                    <div className="about__content">
                         <h2>Sobre Mí</h2>

                         <p className="about__description">
                              Soy desarrollador Fullstack especializado en el
                              desarrollo de aplicaciones web con React,
                              TypeScript y NestJS. Me apasiona crear soluciones
                              modernas, escalables y con una excelente
                              experiencia de usuario.
                         </p>

                         <div className="about__tabs">
                              <button
                                   className={
                                        activeTab === "skills" ? "active" : ""
                                   }
                                   onClick={() => setActiveTab("skills")}
                              >
                                   Especialidades
                              </button>

                              <button
                                   className={
                                        activeTab === "experience"
                                             ? "active"
                                             : ""
                                   }
                                   onClick={() => setActiveTab("experience")}
                              >
                                   Experiencia
                              </button>

                              <button
                                   className={
                                        activeTab === "education"
                                             ? "active"
                                             : ""
                                   }
                                   onClick={() => setActiveTab("education")}
                              >
                                   Estudios
                              </button>
                         </div>

                         <div className="about__skills">
                              {tabs[activeTab].map((item) => (
                                   <div
                                        className="about__skill"
                                        key={item.title}
                                   >
                                        <h3>{item.title}</h3>
                                        <p>{item.description}</p>
                                   </div>
                              ))}
                         </div>
                    </div>
               </div>
          </section>
     );
};
