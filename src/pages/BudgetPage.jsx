import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Target, Zap, AlertTriangle, Plus, Save } from 'lucide-react';

const BudgetPage = () => {
  const navigate = useNavigate();
  const [budgets, setBudgets] = useState({});
  const [transactions, setTransactions] = useState([]);
  const [income, setIncome] = useState(0);
  
  const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser') || '{}');
  const userName = localStorage.getItem('userName') || 'User';
  const userKey = `financeData_${loggedInUser.email || userName}`;

  useEffect(() => {
    if (!loggedInUser.email && !localStorage.getItem('userName')) {
      navigate('/login');
      return;
    }
    
    const existingData = JSON.parse(localStorage.getItem(userKey));
    if (existingData) {
      setTransactions(existingData.transactions || []);
      setBudgets(existingData.budgets || {});
      setIncome(existingData.profile?.salary || 0);
    }
  }, [navigate, loggedInUser.email, userName, userKey]);

  const calculateCategorySpending = (category) => {
    return transactions
      .filter(tx => !tx.isPositive && tx.category === category)
      .reduce((sum, tx) => sum + tx.amount, 0);
  };

  const handleGenerateBudget = (type) => {
    let newBudgets = {};
    if (type === '503020') {
      newBudgets = {
        'Bills': income * 0.5,
        'Food': income * 0.15,
        'Shopping': income * 0.15,
        'General': income * 0.2
      };
    } else if (type === 'aggressive') {
      newBudgets = {
        'Bills': income * 0.4,
        'Food': income * 0.1,
        'Shopping': income * 0.05,
        'General': income * 0.05
      };
    }
    
    setBudgets(newBudgets);
    const existingData = JSON.parse(localStorage.getItem(userKey)) || {};
    existingData.budgets = newBudgets;
    localStorage.setItem(userKey, JSON.stringify(existingData));
  };

  const handleUpdateBudget = (category, limit) => {
    const newBudgets = { ...budgets, [category]: parseFloat(limit) || 0 };
    setBudgets(newBudgets);
    
    const existingData = JSON.parse(localStorage.getItem(userKey)) || {};
    existingData.budgets = newBudgets;
    localStorage.setItem(userKey, JSON.stringify(existingData));
  };

  const categories = ['General', 'Food', 'Shopping', 'Transport', 'Bills'];

  return (
    <div className="animate-fade-in" style={styles.page}>
      <div className="container" style={{maxWidth: '900px'}}>
        <div style={styles.header}>
          <div>
            <h1 style={styles.title}>Budgeting & Limits</h1>
            <p style={styles.subtitle}>Set limits and track your monthly progress.</p>
          </div>
        </div>

        <div className="glass-panel" style={styles.generatorCard}>
          <div style={styles.genHeader}>
            <Zap size={24} color="#f59e0b" />
            <h3>AI Budget Generator</h3>
          </div>
          <p style={{marginBottom: '1.5rem', color: 'var(--text-secondary)'}}>
            Based on your monthly income of <strong>₹{income.toLocaleString()}</strong>, let us suggest a budget.
          </p>
          <div style={styles.genButtons}>
            <button className="btn-primary" onClick={() => handleGenerateBudget('503020')}>
              50/30/20 Rule
            </button>
            <button className="btn-outline" onClick={() => handleGenerateBudget('aggressive')}>
              Aggressive Saver
            </button>
          </div>
        </div>

        <div style={styles.budgetsGrid}>
          {categories.map(cat => {
            const limit = budgets[cat] || 0;
            const spent = calculateCategorySpending(cat);
            const percent = limit > 0 ? Math.min((spent / limit) * 100, 100) : 0;
            const isWarning = percent > 85;
            
            return (
              <div key={cat} className="glass-panel" style={styles.budgetCard}>
                <div style={styles.cardHeader}>
                  <div style={styles.catName}>{cat}</div>
                  <div style={styles.limitInputWrapper}>
                    <span style={{color:'var(--text-secondary)', fontSize:'0.9rem'}}>₹</span>
                    <input 
                      type="number" 
                      style={styles.limitInput} 
                      value={limit || ''} 
                      onChange={(e) => handleUpdateBudget(cat, e.target.value)}
                      placeholder="Set limit"
                    />
                  </div>
                </div>

                <div style={styles.progressData}>
                  <span>₹{spent.toLocaleString()} spent</span>
                  <span style={{color: isWarning ? '#ef4444' : 'var(--text-secondary)'}}>
                    {limit > 0 ? `₹${(limit - spent).toLocaleString()} left` : 'No limit set'}
                  </span>
                </div>

                <div style={styles.progressBarBg}>
                  <div style={{
                    ...styles.progressBarFill, 
                    width: `${percent}%`,
                    background: isWarning ? '#ef4444' : 'var(--accent-color)'
                  }}></div>
                </div>
                
                {isWarning && limit > 0 && (
                  <div style={styles.alertText}>
                    <AlertTriangle size={14} />
                    Nearing or exceeded limit!
                  </div>
                )}
              </div>
            );
          })}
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
    marginBottom: '2rem',
  },
  title: {
    fontSize: '2rem',
    marginBottom: '0.25rem',
  },
  subtitle: {
    color: 'var(--text-secondary)',
  },
  generatorCard: {
    padding: '2rem',
    marginBottom: '2rem',
    background: 'linear-gradient(to right, rgba(245,158,11,0.05), transparent)',
    borderLeft: '4px solid #f59e0b',
  },
  genHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    marginBottom: '1rem',
  },
  genButtons: {
    display: 'flex',
    gap: '1rem',
  },
  budgetsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: '1.5rem',
  },
  budgetCard: {
    padding: '1.5rem',
  },
  cardHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '1.5rem',
  },
  catName: {
    fontWeight: '600',
    fontSize: '1.1rem',
  },
  limitInputWrapper: {
    display: 'flex',
    alignItems: 'center',
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid var(--glass-border)',
    borderRadius: '8px',
    padding: '0.25rem 0.75rem',
  },
  limitInput: {
    background: 'transparent',
    border: 'none',
    color: 'var(--text-primary)',
    width: '80px',
    textAlign: 'right',
    outline: 'none',
    fontSize: '0.95rem',
    fontWeight: '500',
  },
  progressData: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '0.9rem',
    marginBottom: '0.75rem',
    fontWeight: '500',
  },
  progressBarBg: {
    height: '8px',
    background: 'rgba(255,255,255,0.1)',
    borderRadius: '4px',
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    transition: 'width 0.3s ease, background 0.3s ease',
  },
  alertText: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.25rem',
    color: '#ef4444',
    fontSize: '0.8rem',
    marginTop: '0.75rem',
    fontWeight: '500',
  }
};

export default BudgetPage;
