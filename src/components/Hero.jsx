import './Hero.css';

function Hero() {
    const scrollToProducts = () => {
        const section = document.getElementById('productos');
        if (section) {
            section.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <section id="inicio" className="hero">
            <div className="hero-background">
                <div className="hero-overlay"></div>
            </div>
            <div className="container hero-content">
                <div className="hero-text fade-in-up">
                    <h1 className="hero-title">
                        Calzado Sostenible<br />
                        <span className="highlight">Innovación + Confort</span>
                    </h1>
                    <p className="hero-subtitle">
                        Transformamos llantas recicladas en calzado corporativo de alta calidad.
                        Cuida tus pies y el planeta al mismo tiempo.
                    </p>
                    <div className="hero-cta">
                        <button className="btn btn-primary" onClick={scrollToProducts}>
                            <span>Explorar Productos</span>
                            <span className="btn-icon">→</span>
                        </button>
                        <button className="btn btn-secondary" onClick={() => document.getElementById('nosotros').scrollIntoView({ behavior: 'smooth' })}>
                            Conoce Más
                        </button>
                    </div>
                    <div className="hero-stats">
                        <div className="stat">
                            <span className="stat-number">5,000+</span>
                            <span className="stat-label">Llantas Recicladas</span>
                        </div>
                        <div className="stat">
                            <span className="stat-number">100%</span>
                            <span className="stat-label">Eco-Amigable</span>
                        </div>
                        <div className="stat">
                            <span className="stat-number">3,200+</span>
                            <span className="stat-label">Clientes Satisfechos</span>
                        </div>
                    </div>
                </div>
            </div>
            <div className="hero-scroll-indicator">
                <div className="mouse"></div>
                <span>Desliza para descubrir</span>
            </div>
        </section>
    );
}

export default Hero;
