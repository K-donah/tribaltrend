// apiService.js

// Simulate API delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Products API
const products = {
  async getAll() {
    await delay(500);
    return JSON.parse(localStorage.getItem('products') || '[]');
  },
  async getById(id) {
    await delay(300);
    const products = JSON.parse(localStorage.getItem('products') || '[]');
    return products.find(p => p.id === id);
  },
  async create(product) {
    await delay(700);
    const products = JSON.parse(localStorage.getItem('products') || '[]');
    const newProduct = { ...product, id: Date.now(), createdAt: new Date().toISOString() };
    products.push(newProduct);
    localStorage.setItem('products', JSON.stringify(products));
    return newProduct;
  },
  async update(id, updates) {
    await delay(600);
    const products = JSON.parse(localStorage.getItem('products') || '[]');
    const index = products.findIndex(p => p.id === id);
    if (index !== -1) {
      products[index] = { ...products[index], ...updates };
      localStorage.setItem('products', JSON.stringify(products));
      return products[index];
    }
    throw new Error('Product not found');
  },
  async delete(id) {
    await delay(500);
    let products = JSON.parse(localStorage.getItem('products') || '[]');
    products = products.filter(p => p.id !== id);
    localStorage.setItem('products', JSON.stringify(products));
    return { success: true };
  }
};

// Users API
const users = {
  async getAll() {
    await delay(600);
    return JSON.parse(localStorage.getItem('users') || '[]');
  },
  async create(user) {
    await delay(800);
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    if (users.find(u => u.email === user.email)) throw new Error('User already exists');
    const newUser = { ...user, id: Date.now(), createdAt: new Date().toISOString(), orders: [] };
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    return newUser;
  },
  async update(id, updates) {
    await delay(700);
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const index = users.findIndex(u => u.id === id);
    if (index !== -1) {
      users[index] = { ...users[index], ...updates };
      localStorage.setItem('users', JSON.stringify(users));
      return users[index];
    }
    throw new Error('User not found');
  },
  async delete(id) {
    await delay(600);
    let users = JSON.parse(localStorage.getItem('users') || '[]');
    users = users.filter(u => u.id !== id);
    localStorage.setItem('users', JSON.stringify(users));
    return { success: true };
  },
  async addOrder(userId, order) {
    await delay(600);
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const userIndex = users.findIndex(u => u.id === userId);
    if (userIndex !== -1) {
      const newOrder = { ...order, id: Date.now(), date: new Date().toISOString().split('T')[0], status: 'Processing' };
      if (!users[userIndex].orders) users[userIndex].orders = [];
      users[userIndex].orders.push(newOrder);
      localStorage.setItem('users', JSON.stringify(users));
      return newOrder;
    }
    throw new Error('User not found');
  },
  async updateOrderStatus(userId, orderId, status) {
    await delay(600);
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const userIndex = users.findIndex(u => u.id === userId);
    if (userIndex !== -1 && users[userIndex].orders) {
      const orderIndex = users[userIndex].orders.findIndex(o => o.id === orderId);
      if (orderIndex !== -1) {
        users[userIndex].orders[orderIndex].status = status;
        localStorage.setItem('users', JSON.stringify(users));
        return users[userIndex].orders[orderIndex];
      }
    }
    throw new Error('Order not found');
  }
};

// Orders API
const orders = {
  async getAll() {
    await delay(700);
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const allOrders = [];
    users.forEach(user => {
      if (user.orders) {
        user.orders.forEach(order => {
          allOrders.push({ ...order, customerName: user.name, customerEmail: user.email, customerId: user.id });
        });
      }
    });
    return allOrders.sort((a,b) => b.id - a.id);
  },
  async updateStatus(orderId, userId, status) {
    return users.updateOrderStatus(userId, orderId, status);
  }
};

// Analytics API
const analytics = {
  async getSalesData() {
    await delay(800);
    const usersList = JSON.parse(localStorage.getItem('users') || '[]');
    const productsList = JSON.parse(localStorage.getItem('products') || '[]');

    let totalRevenue = 0;
    let totalOrders = 0;
    let popularProducts = {};

    usersList.forEach(user => {
      if (user.orders) {
        user.orders.forEach(order => {
          totalRevenue += order.total;
          totalOrders++;
          order.items.forEach(item => {
            if (popularProducts[item.productId]) {
              popularProducts[item.productId].count += item.quantity;
              popularProducts[item.productId].revenue += item.price * item.quantity;
            } else {
              popularProducts[item.productId] = { id: item.productId, name: item.name, count: item.quantity, revenue: item.price*item.quantity };
            }
          });
        });
      }
    });

    const topProducts = Object.values(popularProducts).sort((a,b)=>b.revenue-a.revenue).slice(0,5);

    const categorySales = {};
    topProducts.forEach(product => {
      const prod = productsList.find(p => p.id === product.id);
      if (prod) {
        categorySales[prod.category] = (categorySales[prod.category] || 0) + product.revenue;
      }
    });

    return { totalRevenue, totalOrders, topProducts, categorySales, userCount: usersList.length };
  }
};

// Auth API
const auth = {
  async login(email, password) {
    await delay(800);
    const usersList = JSON.parse(localStorage.getItem('users') || '[]');
    const user = usersList.find(u => u.email === email && u.password === password);
    if (!user) throw new Error('Invalid email or password');
    const { password: _, ...userWithoutPassword } = user;
    return userWithoutPassword;
  },
  async register(userData) { return users.create(userData); }
};

// Export all services
const apiService = { delay, products, users, orders, analytics, auth };
export default apiService;
