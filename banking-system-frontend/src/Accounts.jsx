import React, { useState, useEffect } from 'react';
import axios from 'axios';

function Accounts() {
  // Form state
  const [formData, setFormData] = useState({
    customerId: '',
    accountType: 'SAVINGS',
    initialBalance: ''
  });

  // Table & Pagination state
  const [accounts, setAccounts] = useState([]);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);

  // Status message state
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  // Fetch paginated accounts (5 per page)
  const fetchAccounts = (pageNumber = 0) => {
    axios.get(`http://localhost:8086/api/accounts?page=${pageNumber}&size=5`)
      .then(res => {
        setAccounts(res.data.content);
        setPage(res.data.pageNumber);
        setTotalPages(res.data.totalPages);
        setTotalElements(res.data.totalElements);
      })
      .catch(err => {
        console.error('Error fetching accounts:', err);
      });
  };

  useEffect(() => {
    fetchAccounts(0);
  }, []);

  // Handle Form Inputs
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Submit New Account
  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage('');
    setError('');

    const payload = {
      customerId: formData.customerId.trim(),
      accountType: formData.accountType,
      initialBalance: parseFloat(formData.initialBalance) || 0.0
    };

    axios.post('http://localhost:8086/api/accounts', payload)
      .then(res => {
        setMessage(`Account opened successfully! Assigned Account ID: ${res.data.accountId}`);
        setFormData({ customerId: '', accountType: 'SAVINGS', initialBalance: '' });
        fetchAccounts(page); // Refresh table
      })
      .catch(err => {
        setError(err.response?.data?.message || 'Failed to create account. Ensure Customer ID exists.');
      });
  };

  // Close / Delete Account
  const handleDelete = (accountId) => {
    if (window.confirm(`Are you sure you want to close account ${accountId}?`)) {
      axios.delete(`http://localhost:8086/api/accounts/${accountId}`)
        .then(() => {
          setMessage(`Account ${accountId} closed successfully.`);
          fetchAccounts(page);
        })
        .catch(err => {
          setError(err.response?.data?.message || 'Cannot close account (must have zero balance)');
        });
    }
  };

  return (
    <div>
      <h2 className="page-title">Accounts</h2>
      <p className="page-subtitle">Manage customer bank accounts and balances</p>

      {message && <div className="alert-success">{message}</div>}
      {error && <div className="alert-error">{error}</div>}

      {/* 1. Open Account Form */}
      <div className="form-card">
        <h3 className="panel-title">Open New Bank Account</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label>Customer ID *</label>
              <input
                type="text"
                name="customerId"
                className="form-input"
                placeholder="e.g. CUS101"
                value={formData.customerId}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Account Type *</label>
              <select
                name="accountType"
                className="form-select"
                value={formData.accountType}
                onChange={handleChange}
              >
                <option value="SAVINGS">SAVINGS</option>
                <option value="CURRENT">CURRENT</option>
              </select>
            </div>

            <div className="form-group">
              <label>Initial Deposit Balance ($)</label>
              <input
                type="number"
                step="0.01"
                name="initialBalance"
                className="form-input"
                placeholder="0.00"
                value={formData.initialBalance}
                onChange={handleChange}
              />
            </div>
          </div>

          <button type="submit" className="btn-primary" style={{ marginTop: '10px' }}>
            Open Account
          </button>
        </form>
      </div>

      {/* 2. Accounts Directory Table */}
      <div className="table-card">
        <h3 className="panel-title">All Bank Accounts (Total: {totalElements})</h3>
        <table className="data-table">
          <thead>
            <tr>
              <th>Account ID</th>
              <th>Customer ID</th>
              <th>Type</th>
              <th>Balance</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {accounts.length === 0 ? (
              <tr>
                <td colSpan="6" style={{ textAlign: 'center', color: '#888' }}>
                  No accounts found.
                </td>
              </tr>
            ) : (
              accounts.map(acc => (
                <tr key={acc.accountId}>
                  <td><strong>{acc.accountId}</strong></td>
                  <td>{acc.customerId}</td>
                  <td>{acc.accountType}</td>
                  <td style={{ fontWeight: 'bold', color: '#1e3a5f' }}>
                    ${acc.balance.toFixed(2)}
                  </td>
                  <td>
                    <span style={{
                      backgroundColor: acc.status === 'ACTIVE' ? '#e6f4ea' : '#fce8e6',
                      color: acc.status === 'ACTIVE' ? '#137333' : '#c5221f',
                      padding: '3px 8px',
                      borderRadius: '3px',
                      fontSize: '12px',
                      fontWeight: 'bold'
                    }}>
                      {acc.status}
                    </span>
                  </td>
                  <td>
                    <button className="btn-danger" onClick={() => handleDelete(acc.accountId)}>
                      Close
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        {/* 3. Pagination Controls */}
        <div className="pagination-bar">
          <button
            className="btn-page"
            disabled={page === 0}
            onClick={() => fetchAccounts(page - 1)}
          >
            ◀ Previous
          </button>
          <span className="page-info">
            Page {totalPages === 0 ? 0 : page + 1} of {totalPages}
          </span>
          <button
            className="btn-page"
            disabled={page + 1 >= totalPages}
            onClick={() => fetchAccounts(page + 1)}
          >
            Next ▶
          </button>
        </div>
      </div>
    </div>
  );
}

export default Accounts;

