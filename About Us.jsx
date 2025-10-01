import React from 'react';

const About = ({ setCurrentView }) => {
  return (
    <div className="container mt-5 pt-4">
      <div className="row">
        <div className="col-lg-8 mx-auto">
          <h1 className="display-4 fw-bold text-center mb-5">About TribalTrend</h1>
          
          <div className="row mb-5">
            <div className="col-md-6">
              <img 
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" 
                alt="TribalTrend Store" 
                className="img-fluid rounded shadow"
              />
            </div>
            <div className="col-md-6">
              <h2 className="h3 mb-3">Our Story</h2>
              <p className="lead">
                Founded in 2020, TribalTrend emerged from a passion for authentic tribal and ethnic fashion. 
                We believe that traditional craftsmanship deserves a place in modern wardrobes.
              </p>
              <p>
                Our journey began with a small collection of handcrafted textiles and has grown into 
                a comprehensive platform celebrating cultural diversity through fashion.
              </p>
            </div>
          </div>

          <div className="row mb-5">
            <div className="col-12">
              <h2 className="h3 mb-4">Our Mission</h2>
              <div className="card border-0 bg-light">
                <div className="card-body p-4">
                  <p className="mb-3">
                    To bridge the gap between traditional tribal artistry and contemporary fashion trends, 
                    creating unique pieces that tell stories and preserve cultural heritage.
                  </p>
                  <p className="mb-0">
                    We work directly with artisans from indigenous communities, ensuring fair trade practices 
                    and sustainable production methods.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="row">
            <div className="col-md-4 mb-4">
              <div className="text-center">
                <div className="bg-primary text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{width: '80px', height: '80px'}}>
                  <i className="fas fa-hands-helping fa-2x"></i>
                </div>
                <h4>Fair Trade</h4>
                <p>Direct partnerships with artisans ensuring fair wages and working conditions</p>
              </div>
            </div>
            <div className="col-md-4 mb-4">
              <div className="text-center">
                <div className="bg-success text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{width: '80px', height: '80px'}}>
                  <i className="fas fa-leaf fa-2x"></i>
                </div>
                <h4>Sustainable</h4>
                <p>Eco-friendly materials and sustainable production practices</p>
              </div>
            </div>
            <div className="col-md-4 mb-4">
              <div className="text-center">
                <div className="bg-warning text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{width: '80px', height: '80px'}}>
                  <i className="fas fa-award fa-2x"></i>
                </div>
                <h4>Authentic</h4>
                <p>Genuine tribal designs crafted using traditional techniques</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;