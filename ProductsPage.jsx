import React, { useState } from 'react';
import { formatCurrency } from './helpers'; // Make sure this exists in helpers.js

// Example: import product images (adjust paths based on your project)
import product1Image from './Flip-flops.jpg';
import product2Image from './TrackPants.jpg';
import product3Image from './Ballerina-flats.jpg';
import product4Image from './Flip-flop.jpg';
import product5Image from './Sweater.jpg';
import product6Image from './Casual.jpg';
import product7Image from './Flip-flop.jpg';
import product8Image from './Sweater.jpg';
import product9Image from './Casual.jpg';



function ProductsPage({ products, addToCart }) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Map product ids to imported images
  const productImages = {
    1: product1Image,
    2: product2Image,
    3: product3Image,
    4: product4Image,
    5: product5Image,
    6: product6Image,
    7: product7Image,
    8: product8Image,
    9: product9Image
    // add more mappings as needed
  };

  // Get unique categories from products
  const categories = ['All', ...new Set(products.map(p => p.category))];

  // Filter products by selected category
  const filteredProducts = selectedCategory === 'All'
    ? products
    : products.filter(p => p.category === selectedCategory);

  return (
    <div className="container py-5">
      <div className="row">
        {/* Categories sidebar */}
        <div className="col-lg-3">
          <div className="category-filter mb-4">
            <h5>Categories</h5>
            {categories.map(category => (
              <div key={category} className="form-check">
                <input
                  className="form-check-input"
                  type="radio"
                  name="category"
                  id={category}
                  checked={selectedCategory === category}
                  onChange={() => setSelectedCategory(category)}
                />
                <label className="form-check-label" htmlFor={category}>
                  {category}
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* Product list */}
        <div className="col-lg-9">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h3>Products</h3>
            <div>
              <select className="form-select form-select-sm">
                <option>Sort by: Newest</option>
                <option>Sort by: Price Low to High</option>
                <option>Sort by: Price High to Low</option>
                <option>Sort by: Most Popular</option>
              </select>
            </div>
          </div>

          <div className="row row-cols-1 row-cols-md-3 g-4">
            {filteredProducts.length > 0 ? (
              filteredProducts.map(product => (
                <div key={product.id} className="col">
                  <div className="card h-100">
                    <img
                      src={productImages[product.id]} // use imported image
                      className="card-img-top product-img"
                      alt={product.name}
                    />
                    <div className="card-body">
                      <span
                        className={`badge ${
                          product.stock > 0 ? 'bg-success' : 'bg-danger'
                        } mb-2`}
                      >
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
              ))
            ) : (
              <div className="col">
                <p>No products found in this category.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductsPage;
