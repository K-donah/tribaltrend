import React, { useState } from 'react';
import logo from './Logo.jpg'; // adjust path if needed

function Footer({ setCurrentView }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email && isValidEmail(email)) {
      console.log('Subscribed email:', email);
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    } else {
      alert('Please enter a valid email address');
    }
  };

  const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  // ✅ Updated Shop Links to use currentView
  const shopLinks = [
    { name: 'Women', view: 'products', filter: 'women' },
    { name: 'Men', view: 'products', filter: 'men' },
    { name: 'Accessories', view: 'products', filter: 'accessories' },
    { name: 'Sale', view: 'products', filter: 'sale' }
  ];

  const companyLinks = [
    { name: 'About Us', view: 'about' },
    { name: 'Careers', view: 'careers' },
    { name: 'Contact', view: 'contact' },
    { name: 'Blog', view: 'blog' }
  ];

  const socialLinks = [
    { icon: 'fab fa-facebook-f', url: 'https://www.facebook.com/profile.php?id=100064162986715&mibextid=wwXIfr&mibextid=wwXIfr', label: 'Facebook' },
    { icon: 'fab fa-twitter', url: 'https://twitter.com/tribaltrend', label: 'Twitter' },
    { icon: 'fab fa-instagram', url: 'https://instagram.com/tribaltrend', label: 'Instagram' },
   { icon: 'fab fa-tiktok', url: 'https://www.tiktok.com/@_tribaltrend?_r=1&_d=el26hk2hlha0g2&sec_uid=MS4wLjABAAAATcdMBEStCYzcbK8ZFjwTJTXNN1uJnQvFkwloo-Kr5F50vhhh7CL5H8qJmN-0_6jY&share_author_id=7496138653217080326&sharer_language=en&source=h5_m&u_code=ek19684e1idcma&item_author_type=1&utm_source=copy&tt_from=copy&enable_checksum=1&utm_medium=ios&share_link_id=D8476444-FDDA-4AC3-A411-414700522062&user_id=7496138653217080326&sec_user_id=MS4wLjABAAAATcdMBEStCYzcbK8ZFjwTJTXNN1uJnQvFkwloo-Kr5F50vhhh7CL5H8qJmN-0_6jY&social_share_type=4&ug_btm=b8727,b0&utm_campaign=client_share&share_app_id=1233', label: 'TikTok' }

  ];

  return (
    <footer className="footer bg-dark text-white">
      <div className="container">
        <div className="row">
          {/* Brand / Social */}
          <div className="col-md-4 mb-4">
            <img src={logo} alt="TribalTrend Logo" className="mb-2" style={{ maxWidth: '50px' }} />
            <p className="text-light">Your one-stop destination for tribal and ethnic fashion trends.</p>
            <div className="d-flex">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  className="me-3 text-white text-decoration-none"
                  aria-label={social.label}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className={social.icon}></i>
                </a>
              ))}
            </div>
          </div>

          {/* Shop Links */}
          <div className="col-md-2 mb-4">
            <h5 className="fw-bold">Shop</h5>
            <ul className="list-unstyled">
              {shopLinks.map((link) => (
                <li key={link.name}>
                  <button
                    className="btn btn-link p-0 text-white text-decoration-none"
                    onClick={() => setCurrentView(link.view)}
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div className="col-md-2 mb-4">
            <h5 className="fw-bold">Company</h5>
            <ul className="list-unstyled">
              {companyLinks.map((link) => (
                <li key={link.name}>
                  <button
                    className="btn btn-link p-0 text-white text-decoration-none"
                    onClick={() => setCurrentView(link.view)}
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="col-md-4 mb-4">
            <h5 className="fw-bold">Subscribe to our Newsletter</h5>
            <p className="text-light">Get the latest updates on new products and upcoming sales</p>

            {subscribed ? (
              <div className="alert alert-success" role="alert">
                Thank you for subscribing! Check your email for confirmation.
              </div>
            ) : (
              <form onSubmit={handleSubscribe}>
                <div className="input-group">
                  <input
                    type="email"
                    className="form-control"
                    placeholder="Your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                  <button className="btn btn-primary" type="submit" disabled={!email}>
                    Subscribe
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
