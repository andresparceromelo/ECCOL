import './MissionVision.css';

function MissionVision() {
    return (
        <section id="mision" className="mission-vision section">
            <div className="container">
                <div className="mv-grid">
                    <div className="mv-card mission-card">
                        <div className="card-header">
                            <div className="card-icon">🎯</div>
                            <h2>Nuestra Misión</h2>
                        </div>
                        <div className="card-body">
                            <p>
                                Proporcionar calzado corporativo de la más alta calidad que combine
                                <strong> confort excepcional</strong> y <strong>responsabilidad ambiental</strong>,
                                transformando llantas recicladas en productos innovadores que reduzcan
                                el impacto ecológico y mejoren la experiencia diaria de nuestros clientes.
                            </p>
                            <ul className="mv-list">
                                <li>
                                    <span className="list-icon">✓</span>
                                    <span>Innovar constantemente en materiales sostenibles</span>
                                </li>
                                <li>
                                    <span className="list-icon">✓</span>
                                    <span>Garantizar comodidad y durabilidad en cada producto</span>
                                </li>
                                <li>
                                    <span className="list-icon">✓</span>
                                    <span>Reducir residuos y promover la economía circular</span>
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div id="vision" className="mv-card vision-card">
                        <div className="card-header">
                            <div className="card-icon">🔭</div>
                            <h2>Nuestra Visión</h2>
                        </div>
                        <div className="card-body">
                            <p>
                                Ser la empresa líder en <strong>calzado eco-amigable</strong> a nivel nacional
                                e internacional, reconocida por nuestra innovación, calidad y compromiso con
                                el medio ambiente. Aspiramos a transformar la industria del calzado corporativo,
                                demostrando que es posible combinar elegancia, confort y sostenibilidad.
                            </p>
                            <ul className="mv-list">
                                <li>
                                    <span className="list-icon">✓</span>
                                    <span>Expandir nuestro impacto ambiental positivo globalmente</span>
                                </li>
                                <li>
                                    <span className="list-icon">✓</span>
                                    <span>Convertir el reciclaje en el estándar de la industria</span>
                                </li>
                                <li>
                                    <span className="list-icon">✓</span>
                                    <span>Inspirar a otras empresas a adoptar prácticas sostenibles</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

                <div className="impact-banner">
                    <h3>Nuestro Impacto en Números</h3>
                    <div className="impact-stats">
                        <div className="impact-stat">
                            <span className="impact-number">12 ton</span>
                            <span className="impact-label">CO₂ Reducido Anualmente</span>
                        </div>
                        <div className="impact-stat">
                            <span className="impact-number">5,000+</span>
                            <span className="impact-label">Llantas Recicladas</span>
                        </div>
                        <div className="impact-stat">
                            <span className="impact-number">98%</span>
                            <span className="impact-label">Satisfacción del Cliente</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default MissionVision;
