import React, { useState } from 'react';

function Orders() {
  const [orders, setOrders] = useState([
    { id: 'ORD001', customerName: 'Alice Smith', date: '2023-10-26', totalPrice: 150.75, status: 'Pending' },
    { id: 'ORD002', customerName: 'Bob Johnson', date: '2023-10-25', totalPrice: 29.99, status: 'Shipped' },
    { id: 'ORD003', customerName: 'Charlie Brown', date: '2023-10-24', totalPrice: 500.00, status: 'Delivered' },
  ]);

  const handleUpdateStatus = (orderId, newStatus) => {
    setOrders(orders.map(order =>
      order.id === orderId ? { ...order, status: newStatus } : order
    ));
  };

  const handleViewDetails = (orderId) => {
    alert(`Viewing details for order: ${orderId}`);
    // In a real app, you'd navigate to a dedicated order detail page or open a modal
  };

  return (
    <div className="orders-content">
      <h1>Orders</h1>
      <table className="dashboard-table">
        <thead>
          <tr>
            <th>Order ID</th>
            <th>Customer Name</th>
            <th>Date</th>
            <th>Total Price</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {orders.map(order => (
            <tr key={order.id}>
              <td>{order.id}</td>
              <td>{order.customerName}</td>
              <td>{order.date}</td>
              <td>${order.totalPrice.toFixed(2)}</td>
              <td>
                <select
                  value={order.status}
                  onChange={(e) => handleUpdateStatus(order.id, e.target.value)}
                  style={{ padding: '5px', borderRadius: '3px', border: '1px solid #ccc' }}
                >
                  <option value="Pending">Pending</option>
                  <option value="Shipped">Shipped</option>
                  <option value="Delivered">Delivered</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </td>
              <td className="action-buttons">
                <button onClick={() => handleViewDetails(order.id)}>View Details</button>
                {/* Update Status is handled by the select dropdown directly */}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Orders;