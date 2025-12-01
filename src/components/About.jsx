import './About.css';

function About() {
    return (
        <section id="nosotros" className="about section">
            <div className="container">
                <div className="about-content">
                    <div className="about-text">
                        <h2 className="section-title">Quiénes Somos</h2>
                        <div className="section-divider"></div>
                        <p className="lead-text">
                            Somos una empresa innovadora dedicada al desarrollo de calzado corporativo
                            que combina <strong>comodidad, estilo y sostenibilidad</strong>.
                        </p>
                        <p>
                            En ECOOL, creemos que el futuro del calzado está en la innovación ecológica.
                            Nuestro proceso único transforma llantas recicladas en suelas de alta calidad,
                            reduciendo residuos y creando productos duraderos que superan las expectativas.
                        </p>
                        <p>
                            Cada par de zapatos que producimos representa nuestro compromiso con el medio
                            ambiente y con ofrecer el máximo confort a nuestros clientes. Utilizamos
                            tecnología de punta y materiales reciclados para crear calzado que no solo
                            se ve bien, sino que también hace bien.
                        </p>
                        <div className="features">
                            <div className="feature">
                                <div className="feature-icon">♻️</div>
                                <div className="feature-content">
                                    <h4>100% Reciclado</h4>
                                    <p>Llantas transformadas en suelas premium</p>
                                </div>
                            </div>
                            <div className="feature">
                                <div className="feature-icon">👔</div>
                                <div className="feature-content">
                                    <h4>Corporativo</h4>
                                    <p>Diseño profesional para ambientes de trabajo</p>
                                </div>
                            </div>
                            <div className="feature">
                                <div className="feature-icon">🌍</div>
                                <div className="feature-content">
                                    <h4>Impacto Positivo</h4>
                                    <p>Reducimos toneladas de residuos anuales</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="about-visual">
                        <div className="visual-card card-1">
                            <div className="card-icon">🌿</div>
                            <h3>Sostenibilidad</h3>
                            <p>Reducimos la huella de carbono en cada paso</p>
                        </div>
                        <div className="visual-card card-2">
                            <div className="card-icon">✨</div>
                            <h3>Innovación</h3>
                            <p>Tecnología de vanguardia en cada diseño</p>
                        </div>
                        <div className="visual-card card-3">
                            <div className="card-icon">💼</div>
                            <h3>Profesionalismo</h3>
                            <p>Calzado elegante para el ambiente laboral</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default About;
