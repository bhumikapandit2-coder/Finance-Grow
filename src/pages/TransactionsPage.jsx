import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Download, Filter, Search, ArrowUpRight, ArrowDownRight, Trash2 } from 'lucide-react';

const TransactionsPage = () => {
  const navigate = useNavigate();
  const [transactions, setTransactions] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTx, setNewTx] = useState({
    title: '', amount: '', type: 'expense', category: 'General', date: new Date().toISOString().split('T')[0]
  });

  const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser') || '{}');
  const userName = localStorage.getItem('userName') || 'User';
  const userKey = `financeData_${loggedInUser.email || userName}`;

  useEffect(() => {
    if (!loggedInUser.email && !localStorage.getItem('userName')) {
      navigate('/login');
      return;
    }
    
    const existingData = JSON.parse(localStorage.getItem(userKey));
    if (existingData && existingData.transactions) {
      setTransactions(existingData.transactions);
    } else {
      setTransactions([]);
    }
  }, [navigate, loggedInUser.email, userName, userKey]);

  const handleAddSubmit = (e) => {
    e.preventDefault();
    const amountNum = parseFloat(newTx.amount);
    if (!amountNum || amountNum <= 0) return;

    const tx = {
      id: Date.now(),
      title: newTx.title,
      category: newTx.category,
      amount: amountNum,
      date: newTx.date,
      isPositive: newTx.type === 'income'
    };

    const updatedTxList = [tx, ...transactions];
    setTransactions(updatedTxList);
    
    // Update local storage
    const existingData = JSON.parse(localStorage.getItem(userKey)) || {};
    existingData.transactions = updatedTxList;
    
    if (tx.isPositive) {
      existingData.balance = (existingData.balance || 0) + amountNum;
    } else {
      existingData.balance = (existingData.balance || 0) - amountNum;
      existingData.spending = (existingData.spending || 0) + amountNum;
    }
    localStorage.setItem(userKey, JSON.stringify(existingData));
    
    setShowAddForm(false);
    setNewTx({ title: '', amount: '', type: 'expense', category: 'General', date: new Date().toISOString().split('T')[0] });
  };

  const handleDelete = (id) => {
    const txToDelete = transactions.find(t => t.id === id);
    if (!txToDelete) return;

    const updatedTxList = transactions.filter(t => t.id !== id);
    setTransactions(updatedTxList);

    const existingData = JSON.parse(localStorage.getItem(userKey)) || {};
    existingData.transactions = updatedTxList;
    
    if (txToDelete.isPositive) {
      existingData.balance -= txToDelete.amount;
    } else {
      existingData.balance += txToDelete.amount;
      existingData.spending -= txToDelete.amount;
    }
    localStorage.setItem(userKey, JSON.stringify(existingData));
  };

  const exportCSV = () => {
    const headers = ['Date', 'Title', 'Category', 'Type', 'Amount'];
    const rows = filteredTransactions.map(tx => [
      tx.date,
      tx.title,
      tx.category,
      tx.isPositive ? 'Income' : 'Expense',
      tx.amount
    ]);
    
    let csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows.map(e => e.join(","))].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "transactions.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const filteredTransactions = transactions.filter(tx => {
    const matchesSearch = tx.title.toLowerCase().includes(searchTerm.toLowerCase()) || tx.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'all' || (filterType === 'income' && tx.isPositive) || (filterType === 'expense' && !tx.isPositive);
    return matchesSearch && matchesType;
  });

  return (
    <div className="animate-fade-in" style={styles.page}>
      <div className="container" style={{maxWidth: '900px'}}>
        <div style={styles.header}>
          <div>
            <h1 style={styles.title}>Transactions</h1>
            <p style={styles.subtitle}>Manage and track all your income and expenses.</p>
          </div>
          <div style={styles.actionGroup}>
            <button className="btn-outline" onClick={exportCSV} style={styles.iconBtn}>
              <Download size={18} />
              Export
            </button>
            <button className="btn-primary" onClick={() => setShowAddForm(true)} style={styles.iconBtn}>
              <Plus size={18} />
              Add New
            </button>
          </div>
        </div>

        {showAddForm && (
          <div className="glass-panel" style={styles.addFormCard}>
            <h3 style={{marginBottom: '1rem'}}>Add Transaction</h3>
            <form onSubmit={handleAddSubmit} style={styles.formGrid}>
              <div style={styles.inputGroup}>
                <label style={styles.label}>Title</label>
                <input type="text" className="input-field" value={newTx.title} onChange={e => setNewTx({...newTx, title: e.target.value})} required placeholder="Groceries, Salary, etc." />
              </div>
              <div style={styles.inputGroup}>
                <label style={styles.label}>Amount</label>
                <input type="number" className="input-field" value={newTx.amount} onChange={e => setNewTx({...newTx, amount: e.target.value})} required placeholder="0.00" />
              </div>
              <div style={styles.inputGroup}>
                <label style={styles.label}>Type</label>
                <select className="input-field" value={newTx.type} onChange={e => setNewTx({...newTx, type: e.target.value})}>
                  <option value="expense">Expense</option>
                  <option value="income">Income</option>
                </select>
              </div>
              <div style={styles.inputGroup}>
                <label style={styles.label}>Category</label>
                <select className="input-field" value={newTx.category} onChange={e => setNewTx({...newTx, category: e.target.value})}>
                  <option value="General">General</option>
                  <option value="Food">Food & Dining</option>
                  <option value="Shopping">Shopping</option>
                  <option value="Transport">Transport</option>
                  <option value="Bills">Bills & Utilities</option>
                  <option value="Salary">Salary</option>
                </select>
              </div>
              <div style={styles.inputGroup}>
                <label style={styles.label}>Date</label>
                <input type="date" className="input-field" value={newTx.date} onChange={e => setNewTx({...newTx, date: e.target.value})} required />
              </div>
              <div style={{...styles.inputGroup, justifyContent: 'flex-end', flexDirection: 'row', gap: '1rem', gridColumn: '1 / -1'}}>
                <button type="button" className="btn-outline" onClick={() => setShowAddForm(false)}>Cancel</button>
                <button type="submit" className="btn-primary">Save Transaction</button>
              </div>
            </form>
          </div>
        )}

        <div className="glass-panel" style={styles.listCard}>
          <div style={styles.filters}>
            <div style={styles.searchWrapper}>
              <Search size={18} style={styles.searchIcon} />
              <input type="text" placeholder="Search transactions..." className="input-field" style={styles.searchInput} value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
            </div>
            <select className="input-field" style={styles.filterSelect} value={filterType} onChange={e => setFilterType(e.target.value)}>
              <option value="all">All Types</option>
              <option value="income">Income Only</option>
              <option value="expense">Expense Only</option>
            </select>
          </div>

          <div style={styles.txList}>
            {filteredTransactions.length === 0 ? (
              <div style={styles.emptyState}>No transactions found.</div>
            ) : (
              filteredTransactions.map(tx => (
                <div key={tx.id} style={styles.txItem}>
                  <div style={styles.txLeft}>
                    <div style={{...styles.txAvatar, background: tx.isPositive ? 'rgba(16,185,129,0.1)' : 'rgba(239,68,68,0.1)', color: tx.isPositive ? 'var(--accent-color)' : '#ef4444'}}>
                      {tx.isPositive ? <ArrowUpRight size={20} /> : <ArrowDownRight size={20} />}
                    </div>
                    <div>
                      <div style={styles.txTitle}>{tx.title}</div>
                      <div style={styles.txCategory}>{tx.category} • {tx.date}</div>
                    </div>
                  </div>
                  <div style={styles.txRight}>
                    <div style={{...styles.txAmount, color: tx.isPositive ? 'var(--accent-color)' : 'var(--text-primary)'}}>
                      {tx.isPositive ? '+' : '-'}₹{tx.amount.toLocaleString()}
                    </div>
                    <button style={styles.deleteBtn} onClick={() => handleDelete(tx.id)}>
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  page: {
    padding: '8rem 0 4rem 0',
    minHeight: '100vh',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '2rem',
    flexWrap: 'wrap',
    gap: '1rem',
  },
  title: {
    fontSize: '2rem',
    marginBottom: '0.25rem',
  },
  subtitle: {
    color: 'var(--text-secondary)',
  },
  actionGroup: {
    display: 'flex',
    gap: '1rem',
  },
  iconBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
  },
  addFormCard: {
    padding: '2rem',
    marginBottom: '2rem',
    border: '1px solid var(--accent-color)',
  },
  formGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '1.5rem',
  },
  inputGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  },
  label: {
    fontSize: '0.875rem',
    fontWeight: '500',
    color: 'var(--text-secondary)',
  },
  listCard: {
    padding: '2rem',
  },
  filters: {
    display: 'flex',
    gap: '1rem',
    marginBottom: '2rem',
    flexWrap: 'wrap',
  },
  searchWrapper: {
    position: 'relative',
    flex: '1',
    minWidth: '250px',
  },
  searchIcon: {
    position: 'absolute',
    left: '1rem',
    top: '50%',
    transform: 'translateY(-50%)',
    color: 'var(--text-secondary)',
  },
  searchInput: {
    paddingLeft: '2.75rem',
  },
  filterSelect: {
    width: 'auto',
    minWidth: '150px',
  },
  txList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  emptyState: {
    textAlign: 'center',
    padding: '3rem 0',
    color: 'var(--text-secondary)',
  },
  txItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '1rem',
    background: 'rgba(255,255,255,0.02)',
    borderRadius: '12px',
    border: '1px solid var(--glass-border)',
    transition: 'transform 0.2s ease',
  },
  txLeft: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
  },
  txAvatar: {
    width: '48px',
    height: '48px',
    borderRadius: '12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  txTitle: {
    fontWeight: '600',
    fontSize: '1rem',
    marginBottom: '0.25rem',
  },
  txCategory: {
    color: 'var(--text-secondary)',
    fontSize: '0.85rem',
  },
  txRight: {
    display: 'flex',
    alignItems: 'center',
    gap: '1.5rem',
  },
  txAmount: {
    fontWeight: '700',
    fontSize: '1.1rem',
  },
  deleteBtn: {
    color: 'var(--text-secondary)',
    padding: '0.5rem',
    borderRadius: '8px',
    transition: 'background 0.2s ease',
  }
};

export default TransactionsPage;
