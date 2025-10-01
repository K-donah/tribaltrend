import React, { useState } from 'react';

const Contact = ({ setCurrentView }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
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
    alert('Thank you for your message! We will get back to you within 24 hours.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const contactInfo = [
    {
      icon: 'fas fa-map-marker-alt',
      title: 'Visit Us',
      details: ['Baroeng, Paballong', 'Botha-Bothe District', 'Botha-Bothe City, P.O Box 1']
    },
    {
      icon: 'fas fa-phone',
      title: 'Call Us',
      details: ['+266 63864977 ', 'Mon-Fri: 9AM-6PM EST']
    },
    {
      icon: 'fas fa-envelope',
      title: 'Email Us',
      details: ['tribaltrend21@gmail.com', 'karabelosebokoana@gmail.com.com']
    }
  ];

  return (
    <div className="container mt-5 pt-4">
      <div className="row">
        <div className="col-lg-10 mx-auto">
          <h1 className="display-4 fw-bold text-center mb-5">Get In Touch</h1>
          
          <div className="row mb-5">
            <div className="col-lg-8 mx-auto text-center">
              <p className="lead">
                Have questions about our products or want to collaborate? We'd love to hear from you!
              </p>
            </div>
          </div>

          <div className="row mb-5">
            {contactInfo.map((info, index) => (
              <div key={index} className="col-md-4 mb-4">
                <div className="text-center">
                  <div className="bg-primary text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{width: '70px', height: '70px'}}>
                    <i className={`${info.icon} fa-2x`}></i>
                  </div>
                  <h5>{info.title}</h5>
                  {info.details.map((detail, idx) => (
                    <p key={idx} className="mb-1">{detail}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="row">
            <div className="col-lg-8 mx-auto">
              <div className="card shadow">
                <div className="card-body p-4">
                  <h3 className="h4 mb-4">Send us a Message</h3>
                  <form onSubmit={handleSubmit}>
                    <div className="row">
                      <div className="col-md-6 mb-3">
                        <label htmlFor="name" className="form-label">Your Name</label>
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
                        <label htmlFor="email" className="form-label">Email Address</label>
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
                      <label htmlFor="subject" className="form-label">Subject</label>
                      <input
                        type="text"
                        className="form-control"
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="mb-3">
                      <label htmlFor="message" className="form-label">Message</label>
                      <textarea
                        className="form-control"
                        id="message"
                        name="message"
                        rows="5"
                        value={formData.message}
                        onChange={handleChange}
                        required
                      ></textarea>
                    </div>
                    <button type="submit" className="btn btn-primary">Send Message</button>
                  </form>
                </div>
              </div>
            </div>
          </div>

          <div className="row mt-5">
            <div className="col-12">
              <div className="card border-0 bg-light">
                <div className="card-body text-center p-4">
                  <h4 className="h5 mb-3">Follow Us</h4>
                  <div className="d-flex justify-content-center">
                    <a href="#" className="text-dark me-3"><i className="fab fa-facebook fa-2x"></i></a>
                    <a href="#" className="text-dark me-3"><i className="fab fa-instagram fa-2x"></i></a>
                    <a href="#" className="text-dark me-3"><i className="fab fa-twitter fa-2x"></i></a>
                    <a href="#" className="text-dark"><i className="fab fa-pinterest fa-2x"></i></a>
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

export default Contact;