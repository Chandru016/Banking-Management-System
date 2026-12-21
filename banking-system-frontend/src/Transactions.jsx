import { useState, useEffect } from 'react';
import axios from 'axios';

function Transactions() {
  const [transactions, setTransactions] = useState([]);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);
  const [filterAccountId, setFilterAccountId] = useState('');
  const [loading, setLoading] = useState(false);

  // Fetch paginated transactions (5 per page, newest first)
  const fetchTransactions = (pageNumber = 0) => {
    setLoading(true);
    axios.get(`http://localhost:2126/api/transactions?page=${pageNumber}&size=5`)
      .then(res => {
        setTransactions(res.data.content);
        setPage(res.data.pageNumber);
        setTotalPages(res.data.totalPages);
        setTotalElements(res.data.totalElements);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching transactions:', err);
        setLoading(false);
      });
  };

  useEffect(() => {
  const loadTransactions = async () => {
    setLoading(true);

    try {
      const res = await axios.get(
        'http://localhost:2126/api/transactions?page=0&size=5'
      );

      setTransactions(res.data.content);
      setPage(res.data.pageNumber);
      setTotalPages(res.data.totalPages);
      setTotalElements(res.data.totalElements);
    } catch (err) {
      console.error('Error fetching transactions:', err);
    } finally {
      setLoading(false);
    }
  };

  loadTransactions();
}, []);
  // Filter transactions by a specific account ID
  const handleSearch = (e) => {
    e.preventDefault();
    if (!filterAccountId.trim()) {
      fetchTransactions(0);
      return;
    }

    setLoading(true);
    axios.get(`http://localhost:2126/api/transactions/account/${filterAccountId.trim()}`)
      .then(res => {
        setTransactions(res.data);
        setTotalPages(1);
        setTotalElements(res.data.length);
        setPage(0);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error filtering transactions:', err);
        setTransactions([]);
        setLoading(false);
      });
  };

  const handleReset = () => {
    setFilterAccountId('');
    fetchTransactions(0);
  };

  // Helper for badge styling based on transaction type
  const getTypeBadge = (type) => {
    if (type === 'DEPOSIT') {
      return { backgroundColor: '#e6f4ea', color: '#137333', label: 'DEPOSIT' };
    } else if (type === 'WITHDRAW') {
      return { backgroundColor: '#fce8e6', color: '#c5221f', label: 'WITHDRAW' };
    } else {
      return { backgroundColor: '#e8f0fe', color: '#1a73e8', label: 'TRANSFER' };
    }
  };

  return (
    <div>
      <h2 className="page-title">Transaction History</h2>
      <p className="page-subtitle">View all account deposits, withdrawals, and transfers</p>

      {/* Filter / Search Bar */}
      <div className="form-card" style={{ maxWidth: '900px', marginBottom: '20px' }}>
        <form onSubmit={handleSearch} style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <div style={{ flex: 1 }}>
            <input
              type="text"
              className="form-input"
              placeholder="Filter by Account ID (e.g. ACC101)..."
              value={filterAccountId}
              onChange={(e) => setFilterAccountId(e.target.value)}
            />
          </div>
          <button type="submit" className="btn-primary" style={{ padding: '8px 16px' }}>
            Filter
          </button>
          {filterAccountId && (
            <button
              type="button"
              className="btn-page"
              onClick={handleReset}
              style={{ padding: '8px 14px' }}
            >
              Reset
            </button>
          )}
        </form>
      </div>

      {/* Transactions Table Card */}
      <div className="table-card" style={{ maxWidth: '900px' }}>
        <h3 className="panel-title">Audit Ledger (Total Transactions: {totalElements})</h3>
        
        {loading ? (
          <p style={{ padding: '20px', textAlign: 'center', color: '#666' }}>Loading records...</p>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th>Tx ID</th>
                <th>Account</th>
                <th>To Account</th>
                <th>Type</th>
                <th>Amount</th>
                <th>Description</th>
                <th>Timestamp</th>
              </tr>
            </thead>
            <tbody>
              {transactions.length === 0 ? (
                <tr>
                  <td colSpan="7" style={{ textAlign: 'center', color: '#888', padding: '20px' }}>
                    No transactions recorded yet.
                  </td>
                </tr>
              ) : (
                transactions.map(tx => {
                  const badge = getTypeBadge(tx.transactionType);
                  const isDeposit = tx.transactionType === 'DEPOSIT';
                  const isWithdraw = tx.transactionType === 'WITHDRAW';

                  return (
                    <tr key={tx.transactionId}>
                      <td><strong>{tx.transactionId}</strong></td>
                      <td>{tx.accountId}</td>
                      <td>{tx.toAccountId || '-'}</td>
                      <td>
                        <span style={{
                          backgroundColor: badge.backgroundColor,
                          color: badge.color,
                          padding: '3px 8px',
                          borderRadius: '3px',
                          fontSize: '11px',
                          fontWeight: 'bold'
                        }}>
                          {badge.label}
                        </span>
                      </td>
                      <td style={{
                        fontWeight: 'bold',
                        color: isDeposit ? '#137333' : isWithdraw ? '#c5221f' : '#1e3a5f'
                      }}>
                        {isDeposit ? `+$${tx.amount.toFixed(2)}` : isWithdraw ? `-$${tx.amount.toFixed(2)}` : `$${tx.amount.toFixed(2)}`}
                      </td>
                      <td>{tx.description || '-'}</td>
                      <td style={{ fontSize: '12px', color: '#666' }}>
                        {new Date(tx.timestamp).toLocaleString()}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        )}

        {/* Pagination Controls */}
        <div className="pagination-bar">
          <button
            className="btn-page"
            disabled={page === 0 || loading}
            onClick={() => fetchTransactions(page - 1)}
          >
            ◀ Previous
          </button>
          <span className="page-info">
            Page {totalPages === 0 ? 0 : page + 1} of {totalPages}
          </span>
          <button
            className="btn-page"
            disabled={page + 1 >= totalPages || loading}
            onClick={() => fetchTransactions(page + 1)}
          >
            Next ▶
          </button>
        </div>
      </div>
    </div>
  );
}

export default Transactions;

