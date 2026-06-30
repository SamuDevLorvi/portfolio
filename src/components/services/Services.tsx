import "./Services.css";
import { services } from "./services-data";

export const Services = () => {
     return (
          <section id="skills" className="services">
               <div className="services__container">
                    <div className="services__header">
                         <h2>Áreas de especialización</h2>
                         <p>
                              Desarrollo soluciones web modernas, escalables y
                              adaptadas a las necesidades de cada proyecto.
                         </p>
                    </div>

                    <div className="services__grid">
                         {services.map((service) => (
                              <article
                                   className="services__card"
                                   key={service.title}
                              >
                                   <span className="services__icon">
                                        {service.icon}
                                   </span>

                                   <h3>{service.title}</h3>

                                   <p>{service.description}</p>
                              </article>
                         ))}
                    </div>
               </div>
          </section>
     );
};
