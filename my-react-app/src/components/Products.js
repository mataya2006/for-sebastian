import React, { useState } from 'react';
import ProductForm from './ProductForm';

function Products() {
  const [products, setProducts] = useState([
    { id: 1, imageUrl: 'https://via.placeholder.com/50', name: 'Laptop Pro', category: 'Electronics', price: 1200, stock: 10, description: 'High performance laptop.' },
    { id: 2, imageUrl: 'https://via.placeholder.com/50', name: 'Wireless Mouse', category: 'Accessories', price: 25, stock: 50, description: 'Ergonomic wireless mouse.' },
  ]);
  const [showAddProductForm, setShowAddProductForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null); // Product being edited

  const handleAddProduct = (newProduct) => {
    setProducts([...products, { ...newProduct, id: products.length + 1 }]);
    setShowAddProductForm(false);
  };

  const handleEditProduct = (updatedProduct) => {
    setProducts(products.map(p => p.id === updatedProduct.id ? updatedProduct : p));
    setEditingProduct(null); // Close form after editing
  };

  const handleDeleteProduct = (id) => {
    setProducts(products.filter(product => product.id !== id));
  };

  const openEditForm = (product) => {
    setEditingProduct(product);
    setShowAddProductForm(true); // Re-use the same form for editing
  };

  return (
    <div className="products-content">
      <h1>Products</h1>
      <button className="add-button" onClick={() => { setShowAddProductForm(true); setEditingProduct(null); }}>
        Add Product
      </button>

      {showAddProductForm && (
        <ProductForm
          onSave={editingProduct ? handleEditProduct : handleAddProduct}
          onCancel={() => { setShowAddProductForm(false); setEditingProduct(null); }}
          initialData={editingProduct}
        />
      )}

      <table className="dashboard-table">
        <thead>
          <tr>
            <th>Image</th>
            <th>Product Name</th>
            <th>Category</th>
            <th>Price</th>
            <th>Stock</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map(product => (
            <tr key={product.id}>
              <td><img src={product.imageUrl} alt={product.name} width="50" height="50" style={{ borderRadius: '5px' }} /></td>
              <td>{product.name}</td>
              <td>{product.category}</td>
              <td>${product.price.toFixed(2)}</td>
              <td>{product.stock}</td>
              <td className="action-buttons">
                <button onClick={() => openEditForm(product)}>Edit</button>
                <button className="delete" onClick={() => handleDeleteProduct(product.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Products;