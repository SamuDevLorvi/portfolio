import "./Hero.css";

export const Hero = () => {
     return (
          <section id="home" className="hero">
               <div className="hero__content">
                    <p className="hero__subtitle">
                         REACT · NESTJS · TYPESCRIPT
                    </p>

                    <h1 className="hero__title">
                         Hola, soy Samuel Lorente <br />
                         <span>Desarrollador Fullstack</span> <br />
                         Convierto ideas en aplicaciones web.
                    </h1>
               </div>
          </section>
     );
};
