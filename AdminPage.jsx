import React, { useState } from "react";

// Helper function to format currency
const formatCurrency = (amount) => {
  return `$${amount.toFixed(2)}`;
};

function AdminPage({ products, users, addProduct, updateProduct, deleteProduct, updateUser, deleteUser }) {
  const [activeTab, setActiveTab] = useState("products");
  const [newProduct, setNewProduct] = useState({ name:'', description:'', price:'', stock:'', category:'', image:'' });
  const [editingProduct, setEditingProduct] = useState(null);
  const [editProductForm, setEditProductForm] = useState({ name:'', description:'', price:'', stock:'', category:'', image:'' });
  const [editingUser, setEditingUser] = useState(null);
  const [editUserForm, setEditUserForm] = useState({ name:'', email:'', role:'customer' });

  const handleAddProduct = async (e) => {
    e.preventDefault();
    const success = await addProduct({
      name: newProduct.name,
      description: newProduct.description,
      price: parseFloat(newProduct.price),
      stock: parseInt(newProduct.stock),
      category: newProduct.category,
      image: newProduct.image
    });
    if (success) setNewProduct({ name:'', description:'', price:'', stock:'', category:'', image:'' });
  };

  const handleEditProduct = (product) => {
    setEditingProduct(product);
    setEditProductForm({ ...product });
  };

  const handleUpdateProduct = async (e) => {
    e.preventDefault();
    if (!editingProduct) return;
    const success = await updateProduct(editingProduct.id, {
      ...editProductForm,
      price: parseFloat(editProductForm.price),
      stock: parseInt(editProductForm.stock)
    });
    if (success) {
      setEditingProduct(null);
      setEditProductForm({ name:'', description:'', price:'', stock:'', category:'', image:'' });
    }
  };

  const handleEditUser = (user) => {
    setEditingUser(user);
    setEditUserForm({ name: user.name, email: user.email, role: user.role });
  };

  const handleUpdateUser = async (e) => {
    e.preventDefault();
    if (!editingUser) return;
    const success = await updateUser(editingUser.id, editUserForm);
    if (success) {
      setEditingUser(null);
      setEditUserForm({ name:'', email:'', role:'customer' });
    }
  };

  return (
    <div className="container py-5">
      <h2 className="mb-4">Admin Dashboard</h2>
      <ul className="nav nav-tabs mb-3">
        {["products","add","users"].map(tab => (
          <li className="nav-item" key={tab}>
            <button
              className={`nav-link ${activeTab===tab?"active":""}`}
              onClick={()=>setActiveTab(tab)}
            >
              {tab.charAt(0).toUpperCase()+tab.slice(1)}
            </button>
          </li>
        ))}
      </ul>

      <div className="card p-3 shadow">
        <div className="card-body">

          {/* Product Management */}
          {activeTab==="products" && (
            <div>
              <h4>Product Management</h4>
              {editingProduct ? (
                <form onSubmit={handleUpdateProduct}>
                  <div className="mb-3">
                    <label>Name</label>
                    <input className="form-control" value={editProductForm.name} onChange={(e)=>setEditProductForm({...editProductForm,name:e.target.value})} required/>
                  </div>
                  <div className="mb-3">
                    <label>Description</label>
                    <textarea className="form-control" value={editProductForm.description} onChange={(e)=>setEditProductForm({...editProductForm,description:e.target.value})} required/>
                  </div>
                  <div className="row">
                    <div className="col mb-3">
                      <label>Price</label>
                      <input type="number" step="0.01" className="form-control" value={editProductForm.price} onChange={(e)=>setEditProductForm({...editProductForm,price:e.target.value})} required/>
                    </div>
                    <div className="col mb-3">
                      <label>Stock</label>
                      <input type="number" className="form-control" value={editProductForm.stock} onChange={(e)=>setEditProductForm({...editProductForm,stock:e.target.value})} required/>
                    </div>
                  </div>
                  <div className="mb-3">
                    <label>Category</label>
                    <select className="form-select" value={editProductForm.category} onChange={(e)=>setEditProductForm({...editProductForm,category:e.target.value})} required>
                      <option value="">Select</option>
                      <option value="Women">Women</option>
                      <option value="Men">Men</option>
                      <option value="Accessories">Accessories</option>
                    </select>
                  </div>
                  <div className="mb-3">
                    <label>Image URL</label>
                    <input type="url" className="form-control" value={editProductForm.image} onChange={(e)=>setEditProductForm({...editProductForm,image:e.target.value})} required/>
                  </div>
                  <div className="d-flex gap-2">
                    <button className="btn btn-primary">Update</button>
                    <button type="button" className="btn btn-secondary" onClick={()=>setEditingProduct(null)}>Cancel</button>
                  </div>
                </form>
              ) : (
                <table className="table table-striped">
                  <thead><tr><th>ID</th><th>Name</th><th>Category</th><th>Price</th><th>Stock</th><th>Actions</th></tr></thead>
                  <tbody>
                    {products.map(p=>(
                      <tr key={p.id}>
                        <td>{p.id}</td>
                        <td>{p.name}</td>
                        <td>{p.category}</td>
                        <td>{formatCurrency(p.price)}</td>
                        <td>{p.stock}</td>
                        <td>
                          <button className="btn btn-sm btn-outline-primary me-1" onClick={()=>handleEditProduct(p)}>Edit</button>
                          <button className="btn btn-sm btn-outline-danger" onClick={()=>deleteProduct(p.id)}>Delete</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          )}

          {/* Add Product */}
          {activeTab==="add" && (
            <div>
              <h4>Add New Product</h4>
              <form onSubmit={handleAddProduct}>
                <div className="mb-3">
                  <label>Name</label>
                  <input className="form-control" value={newProduct.name} onChange={e=>setNewProduct({...newProduct,name:e.target.value})} required/>
                </div>
                <div className="mb-3">
                  <label>Description</label>
                  <textarea className="form-control" value={newProduct.description} onChange={e=>setNewProduct({...newProduct,description:e.target.value})} required/>
                </div>
                <div className="row">
                  <div className="col mb-3">
                    <label>Price</label>
                    <input type="number" step="0.01" className="form-control" value={newProduct.price} onChange={e=>setNewProduct({...newProduct,price:e.target.value})} required/>
                  </div>
                  <div className="col mb-3">
                    <label>Stock</label>
                    <input type="number" className="form-control" value={newProduct.stock} onChange={e=>setNewProduct({...newProduct,stock:e.target.value})} required/>
                  </div>
                </div>
                <div className="mb-3">
                  <label>Category</label>
                  <select className="form-select" value={newProduct.category} onChange={e=>setNewProduct({...newProduct,category:e.target.value})} required>
                    <option value="">Select</option>
                    <option value="Women">Women</option>
                    <option value="Men">Men</option>
                    <option value="Accessories">Accessories</option>
                  </select>
                </div>
                <div className="mb-3">
                  <label>Image URL</label>
                  <input type="url" className="form-control" value={newProduct.image} onChange={e=>setNewProduct({...newProduct,image:e.target.value})} required/>
                </div>
                <button className="btn btn-primary">Add Product</button>
              </form>
            </div>
          )}

          {/* User Management */}
          {activeTab==="users" && (
            <div>
              <h4>User Management</h4>
              {editingUser ? (
                <form onSubmit={handleUpdateUser}>
                  <div className="mb-3"><label>Name</label><input className="form-control" value={editUserForm.name} onChange={e=>setEditUserForm({...editUserForm,name:e.target.value})} required/></div>
                  <div className="mb-3"><label>Email</label><input type="email" className="form-control" value={editUserForm.email} onChange={e=>setEditUserForm({...editUserForm,email:e.target.value})} required/></div>
                  <div className="mb-3">
                    <label>Role</label>
                    <select className="form-select" value={editUserForm.role} onChange={e=>setEditUserForm({...editUserForm,role:e.target.value})} required>
                      <option value="customer">Customer</option>
                      <option value="admin">Admin</option>
                    </select>
                  </div>
                  <div className="d-flex gap-2"><button className="btn btn-primary">Update</button><button type="button" className="btn btn-secondary" onClick={()=>setEditingUser(null)}>Cancel</button></div>
                </form>
              ) : (
                <table className="table table-striped">
                  <thead><tr><th>ID</th><th>Name</th><th>Email</th><th>Role</th><th>Orders</th><th>Actions</th></tr></thead>
                  <tbody>
                    {users.map(u=>(
                      <tr key={u.id}>
                        <td>{u.id}</td><td>{u.name}</td><td>{u.email}</td>
                        <td><span className={`badge ${u.role==="admin"?"bg-danger":"bg-info"}`}>{u.role}</span></td>
                        <td>{u.orders?.length || 0}</td>
                        <td>
                          <button className="btn btn-sm btn-outline-primary me-1" onClick={()=>handleEditUser(u)}>Edit</button>
                          <button className="btn btn-sm btn-outline-danger" onClick={()=>deleteUser(u.id)} disabled={u.role==="admin"}>Delete</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

export default AdminPage;
