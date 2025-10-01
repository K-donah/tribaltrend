import React from 'react';

const Blog = ({ setCurrentView }) => {
  const blogPosts = [
    {
      id: 1,
      title: "The Art of Tribal Textiles: Preserving Ancient Techniques",
      excerpt: "Exploring the rich history and cultural significance behind traditional tribal weaving methods...",
      author: "Sarah Chen",
      date: "March 15, 2024",
      category: "Cultural Heritage",
      image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      readTime: "5 min read"
    },
    {
      id: 2,
      title: "Sustainable Fashion: How TribalTrend Supports Artisan Communities",
      excerpt: "Learn about our fair trade practices and commitment to sustainable fashion production...",
      author: "Marcus Rodriguez",
      date: "March 8, 2024",
      category: "Sustainability",
      image: "https://images.unsplash.com/photo-1464207687429-7505649dae38?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      readTime: "4 min read"
    },
    {
      id: 3,
      title: "Modern Wardrobes with Traditional Roots: Styling Tribal Pieces",
      excerpt: "Discover how to incorporate ethnic fashion into your everyday style with these expert tips...",
      author: "Jessica Williams",
      date: "February 28, 2024",
      category: "Fashion Tips",
      image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      readTime: "6 min read"
    }
  ];

  const categories = ["All Posts", "Cultural Heritage", "Sustainability", "Fashion Tips", "Artisan Stories"];

  return (
    <div className="container mt-5 pt-4">
      <div className="row">
        <div className="col-lg-10 mx-auto">
          <h1 className="display-4 fw-bold text-center mb-5">TribalTrend Blog</h1>
          
          <div className="row mb-5">
            <div className="col-lg-8 mx-auto text-center">
              <p className="lead">
                Stories from the heart of tribal fashion, sustainability, and cultural preservation.
              </p>
            </div>
          </div>

          {/* Categories */}
          <div className="row mb-5">
            <div className="col-12">
              <div className="d-flex flex-wrap justify-content-center gap-2">
                {categories.map((category, index) => (
                  <button 
                    key={index}
                    className={`btn ${index === 0 ? 'btn-primary' : 'btn-outline-primary'} btn-sm`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Blog Posts */}
          <div className="row">
            {blogPosts.map((post) => (
              <div key={post.id} className="col-lg-4 col-md-6 mb-4">
                <div className="card h-100 shadow-sm">
                  <img 
                    src={post.image} 
                    className="card-img-top" 
                    alt={post.title}
                    style={{height: '200px', objectFit: 'cover'}}
                  />
                  <div className="card-body d-flex flex-column">
                    <span className="badge bg-secondary mb-2 align-self-start">{post.category}</span>
                    <h5 className="card-title">{post.title}</h5>
                    <p className="card-text flex-grow-1">{post.excerpt}</p>
                    <div className="mt-auto">
                      <div className="d-flex justify-content-between align-items-center">
                        <small className="text-muted">{post.date}</small>
                        <small className="text-muted">{post.readTime}</small>
                      </div>
                      <div className="d-flex justify-content-between align-items-center mt-2">
                        <small className="text-muted">By {post.author}</small>
                        <button className="btn btn-outline-primary btn-sm">Read More</button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Newsletter Subscription */}
          <div className="row mt-5">
            <div className="col-lg-8 mx-auto">
              <div className="card border-primary">
                <div className="card-body text-center p-5">
                  <h3 className="h4 mb-3">Stay Updated</h3>
                  <p className="mb-4">Subscribe to our newsletter for the latest blog posts and tribal fashion insights</p>
                  <div className="input-group mb-3">
                    <input 
                      type="email" 
                      className="form-control" 
                      placeholder="Enter your email" 
                    />
                    <button className="btn btn-primary" type="button">Subscribe</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Blog;