import "./Footer.css";

export const Footer = () => {
     return (
          <footer className="footer">
               <div className="footer__brand">
                    <strong>Samuel Lorente</strong>
               </div>

               <div className="footer__socials">
                    <a
                         href="https://github.com/SamuDevLorvi"
                         target="_blank"
                         rel="noreferrer"
                    >
                         GitHub
                    </a>
                    <a href="mailto:samuel.lorvi@gmail.com">Mail</a>
                    <a
                         href="https://www.linkedin.com/in/samuel-lorente-vicente"
                         target="_blank"
                         rel="noopener noreferrer"
                    >
                         in
                    </a>
               </div>

               <p>
                    © {new Date().getFullYear()} Samuel Lorente. All rights
                    reserved.
               </p>
          </footer>
     );
};
