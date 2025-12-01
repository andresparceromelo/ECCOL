import { useState, useEffect } from 'react';
import './Header.css';

function Header() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToSection = (sectionId) => {
        const section = document.getElementById(sectionId);
        if (section) {
            section.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <header className={`header ${scrolled ? 'scrolled' : ''}`}>
            <div className="container">
                <nav className="nav">
                    <div className="logo">
                        <span className="logo-icon">🌿</span>
                        <span className="logo-text">ECOOL</span>
                    </div>
                    <ul className="nav-links">
                        <li><a onClick={() => scrollToSection('inicio')}>Inicio</a></li>
                        <li><a onClick={() => scrollToSection('nosotros')}>Quiénes Somos</a></li>
                        <li><a onClick={() => scrollToSection('mision')}>Misión</a></li>
                        <li><a onClick={() => scrollToSection('vision')}>Visión</a></li>
                        <li><a onClick={() => scrollToSection('productos')} className="nav-cta">Productos</a></li>
                    </ul>
                </nav>
            </div>
        </header>
    );
}

export default Header;
