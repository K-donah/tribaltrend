import React from 'react';
import { formatCurrency } from './helpers'; // import the helper
import logo from './Logo.jpg'; // adjust path to your logo if needed

// Import product images (adjust paths to match your project)
import product7Image from './Flip-flop.jpg';
import product8Image from './Sweater.jpg';
import product9Image from './Casual.jpg';
// Map product IDs to imported images
const productImages = {
  1: product7Image,
  2: product8Image,
  3: product9Image,
  // Add more as needed
};

// Home Page Component
function HomePage({ products, addToCart, setCurrentView }) {
    const featuredProducts = products.slice(0, 3);
    
    return (
        <div>
            {/* Hero Section */}
            <section className="hero-section text-center py-5">
                <div className="container">
                    {/* Logo */}
                    <img 
                        src={logo}  // updated to use imported logo
                        alt="TribalTrend Logo" 
                        className="mb-3"
                        style={{ maxWidth: '100px', height: 'auto' }}
                    />

                    <h1 className="display-4 fw-bold">New Season Arrivals</h1>
                    <p className="lead">Discover the latest trends in tribal and ethnic fashion</p>
                    <button 
                        className="btn btn-primary btn-lg mt-3"
                        onClick={() => setCurrentView('products')} // navigate to products page
                    >
                        Shop Now
                    </button>
                </div>
            </section>

            {/* Featured Products Section */}
            <div className="container py-5">
                <h2 className="text-center mb-5">Featured Products</h2>
                <div className="row row-cols-1 row-cols-md-3 g-4">
                    {featuredProducts.map(product => (
                        <div key={product.id} className="col">
                            <div className="card h-100">
                                <img
                                    src={productImages[product.id]} // use imported image
                                    className="card-img-top product-img"
                                    alt={product.name}
                                />
                                <div className="card-body">
                                    <span className={`badge ${product.stock > 0 ? 'bg-success' : 'bg-danger'} mb-2`}>
                                        {product.stock > 0 ? 'In Stock' : 'Out of Stock'}
                                    </span>
                                    <h5 className="card-title">{product.name}</h5>
                                    <p className="card-text">{product.description}</p>
                                    <div className="d-flex justify-content-between align-items-center">
                                        <span className="fw-bold">{formatCurrency(product.price)}</span>
                                        <button 
                                            className="btn btn-primary btn-sm"
                                            onClick={() => addToCart(product)}
                                            disabled={product.stock === 0}
                                        >
                                            <i className="fas fa-cart-plus"></i> Add to Cart
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default HomePage;
