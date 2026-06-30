import { useEffect, useState } from "react";
import { type Project, projects } from "./projects-data";
import { FiX } from "react-icons/fi";
import "./Projects.css";

export const Projects = () => {
     const [selectedProject, setSelectedProject] = useState<Project | null>(
          null,
     );
     useEffect(() => {
          if (!selectedProject) return;

          document.body.style.overflow = "hidden";

          return () => {
               document.body.style.overflow = "";
          };
     }, [selectedProject]);
     return (
          <section id="portfolio" className="projects">
               <div className="projects__container">
                    <div className="projects__header">
                         <h2>Mis Últimos Proyectos</h2>
                         <p>
                              Algunos proyectos personales y trabajos reales
                              donde aplico React, TypeScript, backend y diseño
                              responsive.
                         </p>
                    </div>
                    <div className="projects__grid">
                         {projects.map((project) => (
                              <article
                                   className="projects__card"
                                   key={project.title}
                                   onClick={() => setSelectedProject(project)}
                              >
                                   <div className="projects__image-wrapper">
                                        <img
                                             src={project.image}
                                             alt={project.title}
                                             loading="lazy"
                                        />
                                   </div>

                                   <div className="projects__content">
                                        <span>{project.category}</span>
                                        <h3>{project.title}</h3>

                                        <div className="projects__mini-stack">
                                             {project.stack
                                                  .slice(0, 3)
                                                  .map((tech) => (
                                                       <small key={tech}>
                                                            {tech}
                                                       </small>
                                                  ))}
                                        </div>

                                        <button
                                             type="button"
                                             onClick={(e) => {
                                                  e.stopPropagation();
                                                  setSelectedProject(project);
                                             }}
                                        >
                                             Ver detalles
                                        </button>
                                   </div>
                              </article>
                         ))}
                    </div>
               </div>

               {selectedProject && (
                    <div
                         className="projects__modal-overlay"
                         onClick={() => setSelectedProject(null)}
                    >
                         <div
                              className="projects__modal"
                              role="dialog"
                              aria-modal="true"
                              aria-labelledby="project-modal-title"
                              onClick={(e) => e.stopPropagation()}
                         >
                              <button
                                   className="projects__modal-close"
                                   onClick={() => setSelectedProject(null)}
                                   aria-label="Cerrar modal"
                              >
                                   <FiX />
                              </button>

                              <img
                                   src={selectedProject.image}
                                   alt={selectedProject.title}
                              />

                              <div className="projects__modal-content">
                                   <span>{selectedProject.category}</span>
                                   <h3 id="project-modal-title">
                                        {selectedProject.title}
                                   </h3>
                                   <p>{selectedProject.description}</p>

                                   <div className="projects__modal-section">
                                        <h4>Stack</h4>
                                        <div className="projects__stack">
                                             {selectedProject.stack.map(
                                                  (tech) => (
                                                       <span key={tech}>
                                                            {tech}
                                                       </span>
                                                  ),
                                             )}
                                        </div>
                                   </div>

                                   <div className="projects__modal-section">
                                        <h4>Funcionalidades</h4>
                                        <ul>
                                             {selectedProject.features.map(
                                                  (feature) => (
                                                       <li key={feature}>
                                                            {feature}
                                                       </li>
                                                  ),
                                             )}
                                        </ul>
                                   </div>

                                   <div className="projects__modal-actions">
                                        {selectedProject.demo && (
                                             <a
                                                  href={selectedProject.demo}
                                                  target="_blank"
                                                  rel="noreferrer"
                                             >
                                                  Ver demo
                                             </a>
                                        )}

                                        {selectedProject.github && (
                                             <a
                                                  href={selectedProject.github}
                                                  target="_blank"
                                                  rel="noreferrer"
                                             >
                                                  GitHub
                                             </a>
                                        )}
                                   </div>
                              </div>
                         </div>
                    </div>
               )}
          </section>
     );
};
