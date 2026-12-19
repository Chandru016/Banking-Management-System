import React, { useEffect, useState } from 'react';
import axios from 'axios';

function Dashboard({ setActiveTab }) {
  const [stats, setStats] = useState({ totalAccounts: 0, totalCustomers: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch stats from your Spring Boot Backend on port 8086!
    axios.get('http://localhost:8086/api/dashboard/stats')
      .then(response => {
        setStats(response.data);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error fetching dashboard stats:', error);
        setLoading(false);
      });
  }, []);

  return (
    <div>
      <h2 className="page-title">Dashboard</h2>
      <p className="page-subtitle">Welcome to Bank Management System</p>

      {/* Two Count Cards */}
      <div className="cards-row">
        <div className="stat-card blue">
          <div className="stat-label">Total Accounts</div>
          <div className="stat-number">{loading ? '...' : stats.totalAccounts}</div>
        </div>
        <div className="stat-card green">
          <div className="stat-label">Total Customers</div>
          <div className="stat-number">{loading ? '...' : stats.totalCustomers}</div>
        </div>
      </div>

      {/* Quick Navigation Panel */}
      <div className="panel">
        <div className="panel-title">Quick Navigation</div>
        <div className="quick-link-item" onClick={() => setActiveTab('accounts')}>
          <span>Manage Accounts</span> <span>➔</span>
        </div>
        <div className="quick-link-item" onClick={() => setActiveTab('customers')}>
          <span>Manage Customers</span> <span>➔</span>
        </div>
        <div className="quick-link-item" onClick={() => setActiveTab('transactions')}>
          <span>View Transactions</span> <span>➔</span>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;