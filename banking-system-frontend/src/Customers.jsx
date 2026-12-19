import React, { useState, useEffect } from 'react';
import axios from 'axios';

function Customers() {
  // Form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: ''
  });

  // Table & Pagination state
  const [customers, setCustomers] = useState([]);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);

  // Status message state
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  // Fetch paginated customers (5 per page)
  const fetchCustomers = (pageNumber = 0) => {
    axios.get(`http://localhost:8086/api/customers?page=${pageNumber}&size=5`)
      .then(res => {
        setCustomers(res.data.content);
        setPage(res.data.pageNumber);
        setTotalPages(res.data.totalPages);
        setTotalElements(res.data.totalElements);
      })
      .catch(err => {
        console.error('Error fetching customers:', err);
      });
  };

  useEffect(() => {
    fetchCustomers(0);
  }, []);

  // Handle Form Input Changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Submit New Customer
  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage('');
    setError('');

    axios.post('http://localhost:8086/api/customers', formData)
      .then(res => {
        setMessage(`Customer registered successfully! Assigned ID: ${res.data.id}`);
        setFormData({ name: '', email: '', phone: '', address: '' });
        fetchCustomers(page); // Refresh table
      })
      .catch(err => {
        setError(err.response?.data?.message || 'Failed to create customer');
      });
  };

  // Delete Customer
  const handleDelete = (id) => {
    if (window.confirm(`Are you sure you want to delete customer ${id}?`)) {
      axios.delete(`http://localhost:8086/api/customers/${id}`)
        .then(() => {
          setMessage(`Customer ${id} deleted successfully.`);
          fetchCustomers(page);
        })
        .catch(err => {
          setError(err.response?.data?.message || 'Cannot delete customer (has active accounts)');
        });
    }
  };

  return (
    <div>
      <h2 className="page-title">Customers</h2>
      <p className="page-subtitle">Manage customer profiles and registrations</p>

      {message && <div className="alert-success">{message}</div>}
      {error && <div className="alert-error">{error}</div>}

      {/* 1. Register Form */}
      <div className="form-card">
        <h3 className="panel-title">Add New Customer</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label>Full Name *</label>
              <input
                type="text"
                name="name"
                className="form-input"
                placeholder="e.g. John Doe"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Email *</label>
              <input
                type="email"
                name="email"
                className="form-input"
                placeholder="e.g. john@example.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Phone Number *</label>
              <input
                type="text"
                name="phone"
                className="form-input"
                placeholder="e.g. 9876543210"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Address / City</label>
              <input
                type="text"
                name="address"
                className="form-input"
                placeholder="e.g. Chennai"
                value={formData.address}
                onChange={handleChange}
              />
            </div>
          </div>
          <button type="submit" className="btn-primary" style={{ marginTop: '10px' }}>
            Register Customer
          </button>
        </form>
      </div>

      {/* 2. Customer Directory Table */}
      <div className="table-card">
        <h3 className="panel-title">Customer Directory (Total: {totalElements})</h3>
        <table className="data-table">
          <thead>
            <tr>
              <th>Customer ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Address</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {customers.length === 0 ? (
              <tr>
                <td colSpan="6" style={{ textAlign: 'center', color: '#888' }}>
                  No customers found.
                </td>
              </tr>
            ) : (
              customers.map(c => (
                <tr key={c.id}>
                  <td><strong>{c.id}</strong></td>
                  <td>{c.name}</td>
                  <td>{c.email}</td>
                  <td>{c.phone}</td>
                  <td>{c.address || '-'}</td>
                  <td>
                    <button className="btn-danger" onClick={() => handleDelete(c.id)}>
                      Delete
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
            onClick={() => fetchCustomers(page - 1)}
          >
            ◀ Previous
          </button>
          <span className="page-info">
            Page {totalPages === 0 ? 0 : page + 1} of {totalPages}
          </span>
          <button
            className="btn-page"
            disabled={page + 1 >= totalPages}
            onClick={() => fetchCustomers(page + 1)}
          >
            Next ▶
          </button>
        </div>
      </div>
    </div>
  );
}

export default Customers;

