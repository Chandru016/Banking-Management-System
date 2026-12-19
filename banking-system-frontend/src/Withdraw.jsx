import React, { useState } from 'react';
import axios from 'axios';

function Withdraw() {
  const [formData, setFormData] = useState({
    accountId: '',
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

    const withdrawAmount = parseFloat(formData.amount);
    if (!withdrawAmount || withdrawAmount <= 0) {
      setError('Please enter a valid amount greater than zero.');
      return;
    }

    setLoading(true);

    const payload = {
      accountId: formData.accountId.trim(),
      amount: withdrawAmount,
      description: formData.description.trim() || 'Withdrawal'
    };

    axios.post('http://localhost:8086/api/transactions/withdraw', payload)
      .then(res => {
        setResult(res.data);
        setFormData({ accountId: '', amount: '', description: '' });
        setLoading(false);
      })
      .catch(err => {
        setError(err.response?.data?.message || 'Withdrawal failed. Please check Account ID and balance.');
        setLoading(false);
      });
  };

  return (
    <div>
      <h2 className="page-title">Withdraw Money</h2>
      <p className="page-subtitle">Debit funds directly from a bank account</p>

      {/* Success Box */}
      {result && (
        <div className="alert-success" style={{ maxWidth: '550px' }}>
          <strong>✅ Withdrawal Successful!</strong>
          <div style={{ marginTop: '6px', fontSize: '13px' }}>
            <p><strong>Transaction ID:</strong> {result.transactionId}</p>
            <p><strong>Debited From:</strong> {result.accountId}</p>
            <p><strong>Amount:</strong> -${result.amount.toFixed(2)}</p>
            <p><strong>Date & Time:</strong> {new Date(result.timestamp).toLocaleString()}</p>
          </div>
        </div>
      )}

      {/* Error Box */}
      {error && <div className="alert-error" style={{ maxWidth: '550px' }}>{error}</div>}

      {/* Withdrawal Form */}
      <div className="form-card" style={{ maxWidth: '550px' }}>
        <h3 className="panel-title">Withdrawal Voucher</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Account ID *</label>
            <input
              type="text"
              name="accountId"
              className="form-input"
              placeholder="e.g. ACC101"
              value={formData.accountId}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Withdrawal Amount ($) *</label>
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
            <label>Description / Note (Optional)</label>
            <input
              type="text"
              name="description"
              className="form-input"
              placeholder="e.g. Cash withdrawal, ATM"
              value={formData.description}
              onChange={handleChange}
            />
          </div>

          <button
            type="submit"
            className="btn-primary"
            style={{ width: '100%', marginTop: '10px', backgroundColor: '#a31515' }}
            disabled={loading}
          >
            {loading ? 'Processing Withdrawal...' : 'Confirm & Withdraw'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Withdraw;
