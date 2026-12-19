import React, { useState } from "react";
import "./App.css";

import Dashboard from "./Dashboard";
import Customers from "./Customers";
import Accounts from "./Accounts";
import Deposit from "./Deposit";
import Withdraw from "./Withdraw";
import Transfer from "./Transfer";
import Transactions from "./Transactions";

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div>
      {/* 1. Top Navbar */}
      <div className="navbar">
        🏛 Bank Management System
      </div>

      <div className="app-container">
        {/* 2. Left Sidebar Menu (Matching your 7 required menu items) */}
        <div className="sidebar">
          <div className="sidebar-title">Main Menu</div>
          <button
            className={`sidebar-btn ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            📊 Dashboard
          </button>
          <button
            className={`sidebar-btn ${activeTab === 'accounts' ? 'active' : ''}`}
            onClick={() => setActiveTab('accounts')}
          >
            💳 Accounts
          </button>
          <button
            className={`sidebar-btn ${activeTab === 'customers' ? 'active' : ''}`}
            onClick={() => setActiveTab('customers')}
          >
            👥 Customers
          </button>
          <button
            className={`sidebar-btn ${activeTab === 'deposit' ? 'active' : ''}`}
            onClick={() => setActiveTab('deposit')}
          >
            💰 Deposit
          </button>
          <button
            className={`sidebar-btn ${activeTab === 'withdraw' ? 'active' : ''}`}
            onClick={() => setActiveTab('withdraw')}
          >
            💸 Withdraw
          </button>
          <button
            className={`sidebar-btn ${activeTab === 'transfer' ? 'active' : ''}`}
            onClick={() => setActiveTab('transfer')}
          >
            🔁 Transfer
          </button>
          <button
            className={`sidebar-btn ${activeTab === 'transactions' ? 'active' : ''}`}
            onClick={() => setActiveTab('transactions')}
          >
            📜 Transaction History
          </button>
        </div>

        {/* 3. Main Content Area */}
        <div className="content-area">
          {activeTab === 'dashboard' && <Dashboard setActiveTab={setActiveTab} />}
          {activeTab === 'customers' && <Customers />}
          {activeTab === 'accounts' && <Accounts />}
          {activeTab === 'deposit' &&  <Deposit />}
          {activeTab === 'withdraw' && <Withdraw />}
          {activeTab === 'transfer' && <Transfer />}
          {activeTab === 'transactions' && <Transactions />}
        </div>
      </div>
    </div>
  );
}

export default App;