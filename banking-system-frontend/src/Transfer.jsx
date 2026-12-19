import React, { useState } from 'react';
import axios from 'axios';

function Transfer() {
  const [formData, setFormData] = useState({
    fromAccountId: '',
    toAccountId: '',
    amount: '',
    description: ''
  });

  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setResult(null);

    const fromAcc = formData.fromAccountId.trim();
    const toAcc = formData.toAccountId.trim();
    const transferAmount = parseFloat(formData.amount);

    // Client-side quick checks
    if (!fromAcc || !toAcc) {
      setError('Both Source and Destination Account IDs are required.');
      return;
    }

    if (fromAcc.toUpperCase() === toAcc.toUpperCase()) {
      setError('Cannot transfer money to the same account!');
      return;
    }

    if (!transferAmount || transferAmount <= 0) {
      setError('Please enter a valid transfer amount greater than zero.');
      return;
    }

    setLoading(true);

    const payload = {
      fromAccountId: fromAcc,
      toAccountId: toAcc,
      amount: transferAmount,
      description: formData.description.trim() || `Transfer from ${fromAcc} to ${toAcc}`
    };

    axios.post('http://localhost:8086/api/transactions/transfer', payload)
      .then(res => {
        setResult(res.data);
        setFormData({ fromAccountId: '', toAccountId: '', amount: '', description: '' });
        setLoading(false);
      })
      .catch(err => {
        setError(err.response?.data?.message || 'Transfer failed. Check account IDs and available balance.');
        setLoading(false);
      });
  };

  return (
    <div>
      <h2 className="page-title">Transfer Funds</h2>
      <p className="page-subtitle">Move money securely between two customer accounts</p>

      {/* Success Box */}
      {result && (
        <div className="alert-success" style={{ maxWidth: '600px' }}>
          <strong>✅ Transfer Successful!</strong>
          <div style={{ marginTop: '6px', fontSize: '13px' }}>
            <p><strong>Transaction ID:</strong> {result.transactionId}</p>
            <p><strong>From Account:</strong> {result.accountId}</p>
            <p><strong>To Account:</strong> {result.toAccountId}</p>
            <p><strong>Transferred Amount:</strong> ${result.amount.toFixed(2)}</p>
            <p><strong>Date & Time:</strong> {new Date(result.timestamp).toLocaleString()}</p>
          </div>
        </div>
      )}

      {/* Error Box */}
      {error && <div className="alert-error" style={{ maxWidth: '600px' }}>{error}</div>}

      {/* Transfer Form */}
      <div className="form-card" style={{ maxWidth: '600px' }}>
        <h3 className="panel-title">Fund Transfer Voucher</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label>Source Account (From) *</label>
              <input
                type="text"
                name="fromAccountId"
                className="form-input"
                placeholder="e.g. ACC101"
                value={formData.fromAccountId}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Destination Account (To) *</label>
              <input
                type="text"
                name="toAccountId"
                className="form-input"
                placeholder="e.g. ACC102"
                value={formData.toAccountId}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>Transfer Amount ($) *</label>
            <input
              type="number"
              step="0.01"
              name="amount"
              className="form-input"
              placeholder="0.00"
              value={formData.amount}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Remarks / Purpose (Optional)</label>
            <input
              type="text"
              name="description"
              className="form-input"
              placeholder="e.g. Rent, Invoice #402"
              value={formData.description}
              onChange={handleChange}
            />
          </div>

          <button
            type="submit"
            className="btn-primary"
            style={{ width: '100%', marginTop: '10px' }}
            disabled={loading}
          >
            {loading ? 'Processing Transfer...' : 'Execute Transfer'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Transfer;

