import React, { useState } from 'react';

const Careers = ({ setCurrentView }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    position: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your application! We will review it and get back to you soon.');
    setFormData({ name: '', email: '', position: '', message: '' });
  };

  const jobOpenings = [
    {
      title: "Fashion Designer",
      department: "Design",
      location: "Remote",
      type: "Full-time",
      description: "Create innovative tribal-inspired fashion collections"
    },
    {
      title: "E-commerce Specialist",
      department: "Marketing",
      location: "Hybrid",
      type: "Full-time",
      description: "Manage online store and digital marketing campaigns"
    },
    {
      title: "Artisan Relations Manager",
      department: "Operations",
      location: "Remote",
      type: "Contract",
      description: "Build relationships with tribal artisan communities"
    }
  ];

  return (
    <div className="container mt-5 pt-4">
      <div className="row">
        <div className="col-lg-10 mx-auto">
          <h1 className="display-4 fw-bold text-center mb-5">Join Our Tribe</h1>
          
          <div className="row mb-5">
            <div className="col-lg-8 mx-auto text-center">
              <p className="lead">
                At TribalTrend, we're building more than a fashion brand - we're creating a movement 
                that celebrates cultural diversity and traditional craftsmanship.
              </p>
            </div>
          </div>

          <div className="row mb-5">
            <div className="col-12">
              <h2 className="h3 mb-4">Current Openings</h2>
              <div className="row">
                {jobOpenings.map((job, index) => (
                  <div key={index} className="col-md-6 col-lg-4 mb-4">
                    <div className="card h-100 shadow-sm">
                      <div className="card-body">
                        <h5 className="card-title">{job.title}</h5>
                        <p className="card-text">{job.description}</p>
                        <div className="mt-auto">
                          <small className="text-muted d-block">{job.department}</small>
                          <small className="text-muted d-block">{job.location} • {job.type}</small>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="row">
            <div className="col-lg-8 mx-auto">
              <div className="card shadow">
                <div className="card-body p-4">
                  <h3 className="h4 mb-4">Apply Now</h3>
                  <form onSubmit={handleSubmit}>
                    <div className="row">
                      <div className="col-md-6 mb-3">
                        <label htmlFor="name" className="form-label">Full Name</label>
                        <input
                          type="text"
                          className="form-control"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                        />
                      </div>
                      <div className="col-md-6 mb-3">
                        <label htmlFor="email" className="form-label">Email</label>
                        <input
                          type="email"
                          className="form-control"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    </div>
                    <div className="mb-3">
                      <label htmlFor="position" className="form-label">Position</label>
                      <input
                        type="text"
                        className="form-control"
                        id="position"
                        name="position"
                        value={formData.position}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="mb-3">
                      <label htmlFor="message" className="form-label">Why do you want to join us?</label>
                      <textarea
                        className="form-control"
                        id="message"
                        name="message"
                        rows="4"
                        value={formData.message}
                        onChange={handleChange}
                        required
                      ></textarea>
                    </div>
                    <button type="submit" className="btn btn-primary">Submit Application</button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Careers;