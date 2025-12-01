import './Footer.css';

function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-section">
                        <div className="footer-logo">
                            <span className="logo-icon">🌿</span>
                            <span className="logo-text">ECOOL</span>
                        </div>
                        <p className="footer-description">
                            Transformando llantas en calzado sostenible.
                            Un paso hacia un futuro más verde.
                        </p>
                        <div className="social-links">
                            <a href="#" className="social-icon" aria-label="Facebook">📘</a>
                            <a href="#" className="social-icon" aria-label="Instagram">📷</a>
                            <a href="#" className="social-icon" aria-label="Twitter">🐦</a>
                            <a href="#" className="social-icon" aria-label="LinkedIn">💼</a>
                        </div>
                    </div>

                    <div className="footer-section">
                        <h4>Navegación</h4>
                        <ul className="footer-links">
                            <li><a onClick={() => document.getElementById('inicio').scrollIntoView({ behavior: 'smooth' })}>Inicio</a></li>
                            <li><a onClick={() => document.getElementById('nosotros').scrollIntoView({ behavior: 'smooth' })}>Quiénes Somos</a></li>
                            <li><a onClick={() => document.getElementById('mision').scrollIntoView({ behavior: 'smooth' })}>Misión</a></li>
                            <li><a onClick={() => document.getElementById('vision').scrollIntoView({ behavior: 'smooth' })}>Visión</a></li>
                            <li><a onClick={() => document.getElementById('productos').scrollIntoView({ behavior: 'smooth' })}>Productos</a></li>
                        </ul>
                    </div>

                    <div className="footer-section">
                        <h4>Contacto</h4>
                        <ul className="footer-contact">
                            <li>
                                <span className="contact-icon">📧</span>
                                <span>info@ecool.com</span>
                            </li>
                            <li>
                                <span className="contact-icon">📱</span>
                                <span>+1 (555) 123-4567</span>
                            </li>
                            <li>
                                <span className="contact-icon">📍</span>
                                <span>Calle Verde 123, Ciudad</span>
                            </li>
                        </ul>
                    </div>

                    <div className="footer-section">
                        <h4>Newsletter</h4>
                        <p className="newsletter-text">Recibe noticias sobre sostenibilidad y nuevos productos</p>
                        <div className="newsletter-form">
                            <input type="email" placeholder="Tu email" className="newsletter-input" />
                            <button className="newsletter-btn">Suscribirse</button>
                        </div>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {currentYear} ECOOL. Todos los derechos reservados.</p>
                    <div className="footer-bottom-links">
                        <a href="#">Política de Privacidad</a>
                        <span>•</span>
                        <a href="#">Términos de Uso</a>
                        <span>•</span>
                        <a href="#">Cookies</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
