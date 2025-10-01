import React from 'react';

// Helper function to format currency
const formatCurrency = (amount) => `$${amount.toFixed(2)}`;

// Profile Page Component
function ProfilePage({ user, onLogout }) {
    return (
        <div className="container py-5">
            <div className="row justify-content-center">
                <div className="col-md-8">
                    <div className="card">
                        <div className="card-body">
                            <h2 className="card-title">User Profile</h2>
                            <div className="row mb-4">
                                <div className="col-md-6">
                                    <p><strong>Name:</strong> {user.name}</p>
                                    <p><strong>Email:</strong> {user.email}</p>
                                    <p><strong>Role:</strong> <span className="badge bg-info">{user.role}</span></p>
                                </div>
                            </div>
                            
                            <h4>Order History</h4>
                            {user.orders && user.orders.length === 0 ? (
                                <p>You haven't placed any orders yet.</p>
                            ) : (
                                <div className="table-responsive">
                                    <table className="table">
                                        <thead>
                                            <tr>
                                                <th>Order ID</th>
                                                <th>Date</th>
                                                <th>Total</th>
                                                <th>Status</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {user.orders && user.orders.map(order => (
                                                <tr key={order.id}>
                                                    <td>#{order.id}</td>
                                                    <td>{order.date}</td>
                                                    <td>{formatCurrency(order.total)}</td>
                                                    <td>
                                                        <span className={`badge ${
                                                            order.status === 'Delivered' ? 'bg-success' : 
                                                            order.status === 'Processing' ? 'bg-warning' : 
                                                            'bg-info'
                                                        }`}>
                                                            {order.status}
                                                        </span>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                            
                            <button className="btn btn-outline-danger" onClick={onLogout}>
                                Logout
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ProfilePage;
