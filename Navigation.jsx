import React from 'react';

function Navigation({ user, onLogout, currentView, setCurrentView, cartCount }) {
  const handleClick = (e, view) => {
    e.preventDefault(); // Prevent page reload
    setCurrentView(view);
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm">
      <div className="container">
        <a className="navbar-brand" href="#" onClick={(e) => handleClick(e, 'home')}>
          <i className="fas fa-tshirt"></i> TribalTrend
        </a>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <a
                className={`nav-link ${currentView === 'home' ? 'active' : ''}`}
                href="#"
                onClick={(e) => handleClick(e, 'home')}
              >
                Home
              </a>
            </li>
            <li className="nav-item">
              <a
                className={`nav-link ${currentView === 'products' ? 'active' : ''}`}
                href="#"
                onClick={(e) => handleClick(e, 'products')}
              >
                Products
              </a>
            </li>

            {user && user.role === 'admin' && (
              <>
                <li className="nav-item">
                  <a
                    className={`nav-link ${currentView === 'admin' ? 'active' : ''}`}
                    href="#"
                    onClick={(e) => handleClick(e, 'admin')}
                  >
                    Admin
                  </a>
                </li>
                <li className="nav-item">
                  <a
                    className={`nav-link ${currentView === 'orders' ? 'active' : ''}`}
                    href="#"
                    onClick={(e) => handleClick(e, 'orders')}
                  >
                    Orders
                  </a>
                </li>
                <li className="nav-item">
                  <a
                    className={`nav-link ${currentView === 'analytics' ? 'active' : ''}`}
                    href="#"
                    onClick={(e) => handleClick(e, 'analytics')}
                  >
                    Analytics
                  </a>
                </li>
              </>
            )}
          </ul>

          <div className="d-flex">
            {user ? (
              <>
                <a
                  href="#"
                  className="btn btn-outline-secondary me-2"
                  onClick={(e) => handleClick(e, 'profile')}
                >
                  <i className="fas fa-user"></i> {user.name}
                </a>
                <a href="#" className="btn btn-outline-secondary me-2" onClick={onLogout}>
                  Logout
                </a>
              </>
            ) : (
              <a
                href="#"
                className="btn btn-outline-secondary me-2"
                onClick={(e) => handleClick(e, 'login')}
              >
                <i className="fas fa-sign-in-alt"></i> Login
              </a>
            )}
            <a
              href="#"
              className="btn btn-outline-secondary cart-icon"
              onClick={(e) => handleClick(e, 'cart')}
            >
              <i className="fas fa-shopping-cart"></i>
              {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navigation;
