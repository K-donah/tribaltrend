import React, { useState, useEffect } from 'react';
import { UserProvider } from './UserContext';
import Navigation from './Navigation';
import HomePage from './HomePage';
import ProductsPage from './ProductsPage';
import CartPage from './CartPage';
import LoginPage from './LoginPage';
import ProfilePage from './ProfilePage';
import AdminPage from './AdminPage';
import Footer from './Footer';
import ApiStatus from './ApiStatus';
import LoadingSpinner from './LoadingSpinner';
import { initializeSampleData } from './helpers';
import apiService from './apiService';
import "./App.css"; 
import OrderManagementPage from './OrderManagementPage';
import AnalyticsPage from './AnalyticsPage';
// Import your new pages
import AboutPage from './About Us.jsx';
import CareersPage from './Careers.jsx';
import ContactPage from './Contact.jsx';
import BlogPage from './Blog.jsx';

// Import product images
import product1Image from './Flip-flops.jpg';
import product2Image from './TrackPants.jpg';
import product3Image from './Ballerina-flats.jpg';
import product4Image from './Flip-flop.jpg';
import product5Image from './Sweater.jpg';
import product6Image from './Casual.jpg';

// Initialize sample data
initializeSampleData();

function App() {
  const [user, setUser] = useState(null);
  const [currentView, setCurrentView] = useState('home');
  const [cart, setCart] = useState([]);
  const [products, setProducts] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [apiStatus, setApiStatus] = useState({ message: '', type: '' });

  // Map product ids to imported images
  const productImages = {
    1: product1Image,
    2: product2Image,
    3: product3Image,
    4: product4Image,
    5: product5Image,
    6: product6Image
  };

  // --- Data loading ---
  useEffect(() => {
    const loadData = async () => {
      try {
        setApiStatus({ message: 'Loading data...', type: 'loading' });

        const productsData = await apiService.products.getAll();
        const usersData = await apiService.users.getAll();

        // Add a sample order for first user if none exist
        if (usersData.length > 0 && (!usersData[0].orders || usersData[0].orders.length === 0)) {
          const sampleOrder = {
            total: 100,
            items: [
              {
                productId: productsData[0].id,
                name: productsData[0].name,
                quantity: 1,
                price: productsData[0].price
              }
            ]
          };
          await apiService.users.addOrder(usersData[0].id, sampleOrder);
          usersData[0].orders = [sampleOrder];
        }

        setProducts(productsData);
        setUsers(usersData);

        const savedCart = localStorage.getItem('tribaltrendCart');
        if (savedCart) setCart(JSON.parse(savedCart));

        const savedUser = localStorage.getItem('tribaltrendUser');
        if (savedUser) setUser(JSON.parse(savedUser));

        setApiStatus({ message: 'Data loaded successfully', type: 'success' });
      } catch (error) {
        setApiStatus({ message: `Error loading data: ${error.message}`, type: 'error' });
      } finally {
        setLoading(false);
        setTimeout(() => setApiStatus({ message: '', type: '' }), 3000);
      }
    };
    loadData();
  }, []);

  // --- Persist cart ---
  useEffect(() => {
    localStorage.setItem('tribaltrendCart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    if (user) {
      localStorage.setItem('tribaltrendUser', JSON.stringify(user));
    } else {
      localStorage.removeItem('tribaltrendUser');
    }
  }, [user]);

  // --- Cart Functions ---
  const addToCart = (product) => {
    const existingItem = cart.find(item => item.id === product.id);
    if (existingItem) {
      setCart(cart.map(item => 
        item.id === product.id 
          ? { ...item, quantity: item.quantity + 1 } 
          : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1, image: productImages[product.id] }]);
    }
    setApiStatus({ message: `${product.name} added to cart`, type: 'success' });
    setTimeout(() => setApiStatus({ message: '', type: '' }), 2000);
  };

  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId));
    setApiStatus({ message: 'Item removed from cart', type: 'success' });
    setTimeout(() => setApiStatus({ message: '', type: '' }), 2000);
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(productId);
      return;
    }
    setCart(cart.map(item => 
      item.id === productId 
        ? { ...item, quantity: newQuantity } 
        : item
    ));
  };

  const getCartTotal = () => cart.reduce((total, item) => total + item.price * item.quantity, 0);
  const getCartCount = () => cart.reduce((count, item) => count + item.quantity, 0);

  // --- Auth Functions ---
  const handleLogin = async (email, password) => {
    try {
      setApiStatus({ message: 'Logging in...', type: 'loading' });
      const userData = await apiService.auth.login(email, password);
      setUser(userData);
      setApiStatus({ message: 'Login successful!', type: 'success' });
      setTimeout(() => setApiStatus({ message: '', type: '' }), 2000);
      return true;
    } catch (error) {
      setApiStatus({ message: error.message, type: 'error' });
      setTimeout(() => setApiStatus({ message: '', type: '' }), 3000);
      return false;
    }
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentView('home');
    setApiStatus({ message: 'Logged out successfully', type: 'success' });
    setTimeout(() => setApiStatus({ message: '', type: '' }), 2000);
  };

  const handleRegister = async (name, email, password) => {
    try {
      setApiStatus({ message: 'Creating account...', type: 'loading' });
      const newUser = await apiService.auth.register({ name, email, password });
      setUser(newUser);
      const usersData = await apiService.users.getAll();
      setUsers(usersData);
      setApiStatus({ message: 'Account created successfully!', type: 'success' });
      setTimeout(() => setApiStatus({ message: '', type: '' }), 2000);
      return true;
    } catch (error) {
      setApiStatus({ message: error.message, type: 'error' });
      setTimeout(() => setApiStatus({ message: '', type: '' }), 3000);
      return false;
    }
  };

  // --- Order Functions ---
  const placeOrder = async () => {
    if (cart.length === 0) return null;
    try {
      setApiStatus({ message: 'Placing order...', type: 'loading' });
      const order = {
        total: getCartTotal(),
        items: cart.map(item => ({
          productId: item.id,
          quantity: item.quantity,
          price: item.price,
          name: item.name
        }))
      };
      if (user) {
        await apiService.users.addOrder(user.id, order);
        const usersData = await apiService.users.getAll();
        setUsers(usersData);
      }
      setCart([]);
      setApiStatus({ message: 'Order placed successfully!', type: 'success' });
      setTimeout(() => setApiStatus({ message: '', type: '' }), 3000);
      return order;
    } catch (error) {
      setApiStatus({ message: `Error placing order: ${error.message}`, type: 'error' });
      setTimeout(() => setApiStatus({ message: '', type: '' }), 3000);
      return null;
    }
  };

  // --- Admin Product Functions ---
  const addProduct = async (productData) => {
    try {
      setApiStatus({ message: 'Adding product...', type: 'loading' });
      const newProduct = await apiService.products.create(productData);
      setProducts([...products, newProduct]);
      setApiStatus({ message: 'Product added successfully!', type: 'success' });
      setTimeout(() => setApiStatus({ message: '', type: '' }), 2000);
      return true;
    } catch (error) {
      setApiStatus({ message: error.message, type: 'error' });
      setTimeout(() => setApiStatus({ message: '', type: '' }), 3000);
      return false;
    }
  };

  const updateProduct = async (id, updates) => {
    try {
      setApiStatus({ message: 'Updating product...', type: 'loading' });
      const updatedProduct = await apiService.products.update(id, updates);
      setProducts(products.map(p => p.id === id ? updatedProduct : p));
      setApiStatus({ message: 'Product updated successfully!', type: 'success' });
      setTimeout(() => setApiStatus({ message: '', type: '' }), 2000);
      return true;
    } catch (error) {
      setApiStatus({ message: error.message, type: 'error' });
      setTimeout(() => setApiStatus({ message: '', type: '' }), 3000);
      return false;
    }
  };

  const deleteProduct = async (id) => {
    try {
      setApiStatus({ message: 'Deleting product...', type: 'loading' });
      await apiService.products.delete(id);
      setProducts(products.filter(p => p.id !== id));
      setApiStatus({ message: 'Product deleted successfully!', type: 'success' });
      setTimeout(() => setApiStatus({ message: '', type: '' }), 2000);
      return true;
    } catch (error) {
      setApiStatus({ message: error.message, type: 'error' });
      setTimeout(() => setApiStatus({ message: '', type: '' }), 3000);
      return false;
    }
  };

  // --- Admin User Functions ---
  const updateUser = async (id, updates) => {
    try {
      setApiStatus({ message: 'Updating user...', type: 'loading' });
      const updatedUser = await apiService.users.update(id, updates);
      setUsers(users.map(u => u.id === id ? updatedUser : u));
      setApiStatus({ message: 'User updated successfully!', type: 'success' });
      setTimeout(() => setApiStatus({ message: '', type: '' }), 2000);
      return true;
    } catch (error) {
      setApiStatus({ message: error.message, type: 'error' });
      setTimeout(() => setApiStatus({ message: '', type: '' }), 3000);
      return false;
    }
  };

  const deleteUser = async (id) => {
    try {
      setApiStatus({ message: 'Deleting user...', type: 'loading' });
      await apiService.users.delete(id);
      setUsers(users.filter(u => u.id !== id));
      setApiStatus({ message: 'User deleted successfully', type: 'success' });
      setTimeout(() => setApiStatus({ message: '', type: '' }), 2000);
      return true;
    } catch (error) {
      setApiStatus({ message: error.message, type: 'error' });
      setTimeout(() => setApiStatus({ message: '', type: '' }), 3000);
      return false;
    }
  };

  // --- Admin Order Functions ---
  const updateOrderStatus = async (orderId, userId, status) => {
    try {
      setApiStatus({ message: 'Updating order status...', type: 'loading' });
      await apiService.orders.updateStatus(orderId, userId, status);
      const usersData = await apiService.users.getAll();
      setUsers(usersData);
      setApiStatus({ message: `Order status updated to ${status}!`, type: 'success' });
      setTimeout(() => setApiStatus({ message: '', type: '' }), 2000);
      return true;
    } catch (error) {
      setApiStatus({ message: error.message, type: 'error' });
      setTimeout(() => setApiStatus({ message: '', type: '' }), 3000);
      return false;
    }
  };

  // --- Render views ---
  const renderView = () => {
    if (loading) return <LoadingSpinner />;

    switch(currentView) {
      case 'home':
        return <HomePage products={products} addToCart={addToCart} setCurrentView={setCurrentView} />;
      case 'products':
        return <ProductsPage products={products} addToCart={addToCart} setCurrentView={setCurrentView} />;
      case 'cart':
        return <CartPage 
                  cart={cart} 
                  updateQuantity={updateQuantity} 
                  removeFromCart={removeFromCart} 
                  placeOrder={placeOrder}
                  user={user}
                  setCurrentView={setCurrentView}
               />;
      case 'login':
        return <LoginPage 
                  onLogin={handleLogin} 
                  onRegister={handleRegister}
                  onClose={() => setCurrentView('home')}
                  setCurrentView={setCurrentView}
               />;
      case 'profile':
        return <ProfilePage user={user} onLogout={handleLogout} setCurrentView={setCurrentView} />;
      case 'admin':
        return <AdminPage 
                  products={products} 
                  users={users}
                  addProduct={addProduct}
                  updateProduct={updateProduct}
                  deleteProduct={deleteProduct}
                  updateUser={updateUser}
                  deleteUser={deleteUser}
                  updateOrderStatus={updateOrderStatus}
                  setCurrentView={setCurrentView}
               />;
      case 'orders':
        return <OrderManagementPage users={users} updateOrderStatus={updateOrderStatus} setCurrentView={setCurrentView} />;
      case 'analytics':
        return <AnalyticsPage users={users} setCurrentView={setCurrentView} />;
      case 'about':
        return <AboutPage setCurrentView={setCurrentView} />;
      case 'careers':
        return <CareersPage setCurrentView={setCurrentView} />;
      case 'contact':
        return <ContactPage setCurrentView={setCurrentView} />;
      case 'blog':
        return <BlogPage setCurrentView={setCurrentView} />;
      default:
        return <HomePage products={products} addToCart={addToCart} setCurrentView={setCurrentView} />;
    }
  };

  return (
    <UserProvider value={{ user, setUser }}>
      <div className="App">
        <Navigation 
          user={user} 
          onLogout={handleLogout} 
          currentView={currentView}
          setCurrentView={setCurrentView}
          cartCount={getCartCount()}
        />

        {apiStatus.message && (
          <ApiStatus message={apiStatus.message} type={apiStatus.type} />
        )}

        {renderView()}

        <Footer setCurrentView={setCurrentView} />
      </div>
    </UserProvider>
  );
}

export default App;
