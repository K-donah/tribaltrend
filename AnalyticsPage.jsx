import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

function AnalyticsPage({ users }) {
  // Flatten all orders
  const orders = users.flatMap(user => user.orders || []);

  // Compute total revenue and number of orders
  const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
  const totalOrders = orders.length;

  // Compute top products
  const productMap = {};
  orders.forEach(order => {
    order.items.forEach(item => {
      if (!productMap[item.name]) productMap[item.name] = 0;
      productMap[item.name] += item.quantity;
    });
  });
  const topProducts = Object.entries(productMap).map(([name, quantity]) => ({ name, quantity }));

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#A28AFF'];

  return (
    <div className="container my-4 analytics-page">
      <h2 className="mb-3">Analytics Dashboard</h2>
      <div className="mb-4">
        <p><strong>Total Orders:</strong> {totalOrders}</p>
        <p><strong>Total Revenue:</strong> ${totalRevenue.toFixed(2)}</p>
      </div>

      <div className="mb-5">
        <h4>Top Products (Quantity Sold)</h4>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={topProducts}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="quantity" fill="#8884d8" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="mb-5">
        <h4>Product Distribution</h4>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={topProducts}
              dataKey="quantity"
              nameKey="name"
              outerRadius={100}
              label
            >
              {topProducts.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default AnalyticsPage;
