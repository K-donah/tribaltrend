import React from 'react';

function OrderManagementPage({ users, updateOrderStatus, sendEmail }) {

  const handleStatusChange = async (userId, orderId, event, userEmail, orderItems) => {
    const newStatus = event.target.value;

    // Confirm important actions
    let confirmMessage = "";
    if (newStatus === "Shipped") confirmMessage = "Approve this order and notify the customer?";
    else if (newStatus === "Cancelled") confirmMessage = "Cancel this order?";
    else if (newStatus === "Delivered") confirmMessage = "Mark this order as Delivered?";

    if (confirmMessage && !window.confirm(confirmMessage)) return;

    try {
      await updateOrderStatus(orderId, userId, newStatus);

      // If approved/shipped, send email
      if (newStatus === "Shipped") {
        const itemList = orderItems.map(i => `${i.quantity} x ${i.name}`).join(", ");
        const subject = "Your Order Has Been Approved";
        const body = `Hello,\n\nYour order (#${orderId}) has been approved and is on its way!\n\nItems: ${itemList}\n\nThank you for shopping with us.`;
        await sendEmail(userEmail, subject, body);
      }

      alert("Order status updated successfully!");
    } catch (err) {
      console.error("Error updating order status:", err);
      alert("Failed to update order status.");
    }
  };

  return (
    <div className="container my-4 order-management">
      <h2 className="mb-4">Order Management</h2>
      {users.map(user => (
        <div key={user.id} className="user-orders mb-5">
          <h4>{user.name} ({user.email})</h4>
          {user.orders && user.orders.length > 0 ? (
            <div className="table-responsive">
              <table className="table table-bordered table-striped mt-2">
                <thead className="table-light">
                  <tr>
                    <th>Order ID</th>
                    <th>Items</th>
                    <th>Total</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {user.orders.map((order, idx) => (
                    <tr key={idx}>
                      <td>{order.id || idx + 1}</td>
                      <td>
                        {order.items.map(item => (
                          <div key={item.productId}>
                            {item.name} x {item.quantity}
                          </div>
                        ))}
                      </td>
                      <td>${order.total.toFixed(2)}</td>
                      <td>
                        <select
                          className="form-select"
                          value={order.status || 'Pending'}
                          onChange={(e) => handleStatusChange(user.id, order.id || idx, e, user.email, order.items)}
                        >
                          <option>Pending</option>
                          <option>Processing</option>
                          <option>Shipped</option>
                          <option>Delivered</option>
                          <option>Cancelled</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p>No orders for this user</p>
          )}
        </div>
      ))}
    </div>
  );
}

export default OrderManagementPage;
