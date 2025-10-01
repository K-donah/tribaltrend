// Initialize sample data if not exists
export const initializeSampleData = () => {
  if (!localStorage.getItem('products') || JSON.parse(localStorage.getItem('products')).length === 0) {
    const sampleProducts = [
      {
        id: 1,
        name: "Tribal Pattern Dress",
        description: "Beautiful tribal pattern dress perfect for special occasions.",
        price: 59.99,
        stock: 10,
        category: "Women",
        image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=464&q=80",
        createdAt: new Date().toISOString()
      },
      {
        id: 2,
        name: "Ethnic Denim Jacket",
        description: "Timeless denim jacket with ethnic patterns that goes with everything in your wardrobe.",
        price: 79.99,
        stock: 5,
        category: "Men",
        image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=387&q=80",
        createdAt: new Date().toISOString()
      },
      {
        id: 3,
        name: "Traditional Evening Gown",
        description: "Stunning evening gown with traditional patterns for special occasions and formal events.",
        price: 129.99,
        stock: 8,
        category: "Women",
        image: "https://images.unsplash.com/photo-1588117305388-c2631a279f82?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=387&q=80",
        createdAt: new Date().toISOString()
      },
      {
        id: 4,
        name: "Cultural Print T-Shirt",
        description: "Comfortable cotton t-shirt with cultural prints for everyday wear. Multiple colors available.",
        price: 29.99,
        stock: 20,
        category: "Men",
        image: "https://images.unsplash.com/photo-1618932260643-eee4a2f652a6?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=387&q=80",
        createdAt: new Date().toISOString()
      },
      {
        id: 5,
        name: "Artisanal Handbag",
        description: "Handcrafted handbag with traditional patterns and premium materials.",
        price: 199.99,
        stock: 0,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=436&q=80",
        createdAt: new Date().toISOString()
      },
      {
        id: 6,
        name: "Men's Formal Shirt with Tribal Print",
        description: "Classic formal shirt with subtle tribal patterns for business occasions and professional settings.",
        price: 49.99,
        stock: 15,
        category: "Men",
        image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=425&q=80",
        createdAt: new Date().toISOString()
      }
    ];
    localStorage.setItem('products', JSON.stringify(sampleProducts));
  }
  
  if (!localStorage.getItem('users') || JSON.parse(localStorage.getItem('users')).length === 0) {
    const sampleUsers = [
      {
        id: 1,
        email: "admin@tribaltrend.com",
        password: "admin123",
        name: "Admin User",
        role: "admin",
        orders: [],
        createdAt: new Date().toISOString()
      },
      {
        id: 2,
        email: "customer@tribaltrend.com",
        password: "customer123",
        name: "John Doe",
        role: "customer",
        orders: [
          {
            id: 1001,
            date: "2023-05-15",
            total: 129.98,
            status: "Processing",
            items: [
              { productId: 1, quantity: 1, price: 59.99, name: "Tribal Pattern Dress" },
              { productId: 4, quantity: 2, price: 29.99, name: "Cultural Print T-Shirt" }
            ]
          }
        ],
        createdAt: new Date().toISOString()
      },
      {
        id: 3,
        email: "jane.smith@example.com",
        password: "password123",
        name: "Jane Smith",
        role: "customer",
        orders: [
          {
            id: 1002,
            date: "2023-06-20",
            total: 209.97,
            status: "Shipped",
            items: [
              { productId: 2, quantity: 1, price: 79.99, name: "Ethnic Denim Jacket" },
              { productId: 6, quantity: 2, price: 49.99, name: "Men's Formal Shirt with Tribal Print" }
            ]
          }
        ],
        createdAt: new Date().toISOString()
      }
    ];
    localStorage.setItem('users', JSON.stringify(sampleUsers));
  }
};

// Format currency to Rands
export const formatCurrency = (amount) => {
  return `R${amount.toFixed(2)}`;
};