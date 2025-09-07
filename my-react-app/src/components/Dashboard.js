import React from 'react';
import './Dashboard.css'; // Specific dashboard styling

function Dashboard() {
  // These would typically come from an API call
  const totalProducts = 150;
  const totalOrders = 75;

  return (
    <div className="dashboard-content">
      <h1>Dashboard Overview</h1>
      <div className="stats-cards">
        <div className="card">
          <h3>Total Products</h3>
          <p>{totalProducts}</p>
        </div>
        <div className="card">
          <h3>Total Orders</h3>
          <p>{totalOrders}</p>
        </div>
      </div>
      {/* Add more dashboard widgets here */}
    </div>
  );
}

export default Dashboard;