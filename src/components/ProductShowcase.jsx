import { useState } from 'react';
import './ProductShowcase.css';

function ProductShowcase() {
    const [selectedProduct, setSelectedProduct] = useState(null);

    const products = [
        {
            id: 1,
            name: 'Zapato Ejecutivo Clásico',
            price: '200.000$',
            description: 'Elegante zapato de cuero sintético con suela reciclada. Perfecto para reuniones y presentaciones.',
            features: ['Suela de llanta reciclada', 'Plantilla ergonómica', 'Resistente al agua'],
            color: '#2d2d2d'
        },
        {
            id: 2,
            name: 'Zapato Casual Corporativo',
            price: '150.000$',
            description: 'Comodidad todo el día con estilo profesional. Ideal para uso diario en la oficina.',
            features: ['Ultra ligero', 'Transpirable', 'Diseño moderno'],
            color: '#654321'
        },
        {
            id: 3,
            name: 'Zapato Deportivo Profesional',
            price: '220.000$',
            description: 'Lo mejor de ambos mundos: atlético y profesional. Para oficinas con código vestuario flexible.',
            features: ['Doble amortiguación', 'Antideslizante', 'Máxima durabilidad'],
            color: '#1a3d2a'
        }
    ];

    return (
        <section id="productos" className="products section">
            <div className="container">
                <div className="section-header text-center">
                    <h2 className="section-title">Nuestros Productos</h2>
                    <div className="section-divider" style={{ margin: '0 auto 1rem' }}></div>
                    <p className="section-subtitle">
                        Calzado corporativo que combina elegancia, comodidad y sostenibilidad
                    </p>
                </div>

                <div className="products-grid">
                    {products.map((product) => (
                        <div
                            key={product.id}
                            className="product-card"
                            onClick={() => setSelectedProduct(product)}
                        >
                            <div className="product-image" style={{ background: `linear-gradient(135deg, ${product.color} 0%, ${product.color}dd 100%)` }}>
                                <div className="shoe-placeholder">👞</div>
                                <div className="eco-badge">
                                    <span className="badge-icon">🌿</span>
                                    <span>Eco-Friendly</span>
                                </div>
                            </div>
                            <div className="product-info">
                                <h3 className="product-name">{product.name}</h3>
                                <p className="product-description">{product.description}</p>
                                <ul className="product-features">
                                    {product.features.map((feature, index) => (
                                        <li key={index}>
                                            <span className="feature-bullet">•</span>
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                                <div className="product-footer">
                                    <span className="product-price">{product.price}</span>
                                    <button className="btn-add-cart">
                                        Agregar al Carrito
                                        <span className="cart-icon">🛒</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="cta-section">
                    <div className="cta-card">
                        <h3>¿Listo para dar el paso hacia la sostenibilidad?</h3>
                        <p>Únete a miles de profesionales que ya eligieron ECOOL</p>
                        <button className="btn-shop-now">
                            Comprar Ahora
                            <span className="arrow-icon">→</span>
                        </button>
                    </div>
                </div>
            </div>

            {selectedProduct && (
                <div className="modal-overlay" onClick={() => setSelectedProduct(null)}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <button className="modal-close" onClick={() => setSelectedProduct(null)}>×</button>
                        <div className="modal-body">
                            <div className="modal-image" style={{ background: `linear-gradient(135deg, ${selectedProduct.color} 0%, ${selectedProduct.color}dd 100%)` }}>
                                <div className="shoe-placeholder large">👞</div>
                            </div>
                            <div className="modal-info">
                                <h2>{selectedProduct.name}</h2>
                                <p className="modal-price">{selectedProduct.price}</p>
                                <p className="modal-description">{selectedProduct.description}</p>
                                <h4>Características:</h4>
                                <ul className="modal-features">
                                    {selectedProduct.features.map((feature, index) => (
                                        <li key={index}>✓ {feature}</li>
                                    ))}
                                </ul>
                                <button className="btn-purchase">Comprar Ahora</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}

export default ProductShowcase;
