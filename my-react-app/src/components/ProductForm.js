import React, { useState, useEffect } from 'react';

function ProductForm({ onSave, onCancel, initialData }) {
  const [productName, setProductName] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('Electronics'); // Default category
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [stockQuantity, setStockQuantity] = useState('');

  useEffect(() => {
    if (initialData) {
      setProductName(initialData.name);
      setPrice(initialData.price);
      setCategory(initialData.category);
      setDescription(initialData.description);
      setImageUrl(initialData.imageUrl);
      setStockQuantity(initialData.stock);
    } else {
      // Reset form if no initialData (for Add Product)
      setProductName('');
      setPrice('');
      setCategory('Electronics');
      setDescription('');
      setImageUrl('');
      setStockQuantity('');
    }
  }, [initialData]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const newProduct = {
      id: initialData ? initialData.id : null, // Preserve ID if editing
      name: productName,
      price: parseFloat(price),
      category,
      description,
      imageUrl,
      stock: parseInt(stockQuantity, 10),
    };
    onSave(newProduct);
  };

  return (
    <div className="form-container">
      <h2>{initialData ? 'Edit Product' : 'Add New Product'}</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="productName">Product Name:</label>
          <input
            type="text"
            id="productName"
            value={productName}
            onChange={(e) => setProductName(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="price">Price:</label>
          <input
            type="number"
            id="price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            step="0.01"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="category">Category:</label>
          <select
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="Electronics">Electronics</option>
            <option value="Books">Books</option>
            <option value="Clothing">Clothing</option>
            <option value="Home Goods">Home Goods</option>
            <option value="Gear">Gear</option>
            {/* Add more categories as needed */}
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="description">Description:</label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          ></textarea>
        </div>
        <div className="form-group">
          <label htmlFor="imageUrl">Image URL:</label>
          <input
            type="text" // In a real app, this would be an actual file upload
            id="imageUrl"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
          />
        </div>
        <div className="form-group">
          <label htmlFor="stockQuantity">Stock Quantity:</label>
          <input
            type="number"
            id="stockQuantity"
            value={stockQuantity}
            onChange={(e) => setStockQuantity(e.target.value)}
            required
          />
        </div>
        <div className="form-buttons">
          <button type="submit" className="submit">Save Product</button>
          <button type="button" className="cancel" onClick={onCancel}>Cancel</button>
        </div>
      </form>
    </div>
  );
}

export default ProductForm;