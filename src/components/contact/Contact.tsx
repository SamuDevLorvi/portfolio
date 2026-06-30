import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import "./Contact.css";

export const Contact = () => {
     const formRef = useRef<HTMLFormElement>(null);
     const [isSending, setIsSending] = useState(false);
     const [messageStatus, setMessageStatus] = useState("");

     const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
          e.preventDefault();

          if (!formRef.current) return;

          setIsSending(true);
          setMessageStatus("");

          try {
               await emailjs.sendForm(
                    import.meta.env.VITE_EMAILJS_SERVICE_ID,
                    import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
                    formRef.current,
                    {
                         publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
                    },
               );

               setMessageStatus("Mensaje enviado correctamente.");
               formRef.current.reset();
          } catch (error) {
               console.error(error);
               setMessageStatus("Ha ocurrido un error. Inténtalo de nuevo.");
          } finally {
               setIsSending(false);
          }
     };

     return (
          <section id="contact" className="contact">
               <div className="contact__container">
                    <div className="contact__content">
                         <h2>Hablemos.</h2>

                         <p>
                              Estoy disponible para proyectos freelance,
                              desarrollo de aplicaciones web y nuevas
                              oportunidades como desarrollador Fullstack. Si
                              tienes una idea o un proyecto en mente, estaré
                              encantado de hablar contigo.
                         </p>

                         <div className="contact__info">
                              <p>
                                   Email:{" "}
                                   <a href="mailto:samuellorentevicente@gmail.com">
                                        samuellorentevicente@gmail.com
                                   </a>
                              </p>

                              <p>
                                   Teléfono:{" "}
                                   <a href="tel:+34664152856">
                                        +34 664 15 28 56
                                   </a>
                              </p>

                              <p>
                                   GitHub:{" "}
                                   <a
                                        href="https://github.com/SamuDevLorvi"
                                        target="_blank"
                                        rel="noreferrer"
                                   >
                                        @SamuDevLorvi
                                   </a>
                              </p>
                              <p>📍 Lorca, Murcia, España</p>
                              <p>💼 Disponible para nuevas oportunidades</p>
                         </div>

                         <form
                              ref={formRef}
                              className="contact__form"
                              onSubmit={handleSubmit}
                         >
                              <input
                                   name="user_name"
                                   type="text"
                                   placeholder="Nombre *"
                                   required
                              />
                              <input
                                   name="user_email"
                                   type="email"
                                   placeholder="Correo electrónico *"
                                   required
                              />
                              <input
                                   name="subject"
                                   type="text"
                                   placeholder="Asunto"
                              />
                              <textarea
                                   name="message"
                                   placeholder="Mensaje"
                                   required
                              />

                              <button type="submit" disabled={isSending}>
                                   {isSending ? "Enviando..." : "Enviar"}
                              </button>

                              {messageStatus && (
                                   <p className="contact__status">
                                        {messageStatus}
                                   </p>
                              )}
                         </form>
                    </div>

                    <div className="contact__image-wrapper">
                         <img
                              src="/assets/hero-mobile.webp"
                              alt="Samuel Lorente"
                         />
                    </div>
               </div>
          </section>
     );
};
