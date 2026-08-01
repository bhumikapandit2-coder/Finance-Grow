import { useState, useEffect } from 'react';
import { CreditCard, DollarSign, Activity, ArrowUpRight, ArrowDownRight, PieChart } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';

const chartData = [
  { name: 'Jan', value: 4000 },
  { name: 'Feb', value: 3000 },
  { name: 'Mar', value: 5000 },
  { name: 'Apr', value: 4500 },
  { name: 'May', value: 6000 },
  { name: 'Jun', value: 5500 },
  { name: 'Jul', value: 7000 },
];

const DashboardPage = () => {
  const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser') || '{}');
  const userName = localStorage.getItem('userName') || 'User';
  const userKey = `financeData_${loggedInUser.email || userName}`;

  const initData = JSON.parse(localStorage.getItem(userKey)) || {
    balance: 0, spending: 0, investments: 0, subscriptions: 0, transactions: []
  };

  const [balance, setBalance] = useState(initData.balance);
  const [spending, setSpending] = useState(initData.spending);
  const [investments, setInvestments] = useState(initData.investments);
  const [subscriptions, setSubscriptions] = useState(initData.subscriptions);
  const [transactions, setTransactions] = useState(initData.transactions);
  
  const [modalConfig, setModalConfig] = useState({ isOpen: false, type: '', title: '' });
  const [amountInput, setAmountInput] = useState('');

  useEffect(() => {
    const data = { balance, spending, investments, subscriptions, transactions };
    localStorage.setItem(userKey, JSON.stringify(data));
  }, [balance, spending, investments, subscriptions, transactions, userKey]);

  const openModal = (type, title) => {
    setModalConfig({ isOpen: true, type, title });
    setAmountInput('');
  };

  const handleModalSubmit = () => {
    const amount = parseFloat(amountInput);
    if (!amount || isNaN(amount) || amount <= 0) {
      alert("Please enter a valid amount greater than 0.");
      return;
    }

    if (modalConfig.type === 'expense') {
      if (balance < amount) {
        alert("Not enough balance for this expense!");
        return;
      }
      setBalance(prev => prev - amount);
      setSpending(prev => prev + amount);
      setTransactions(prev => [{
        id: Date.now(), title: "Manual Expense", category: "Shopping", amount: amount, date: "Just now", isPositive: false
      }, ...prev]);
    } else if (modalConfig.type === 'funds') {
      setBalance(prev => prev + amount);
      setTransactions(prev => [{
        id: Date.now(), title: "Added Funds", category: "Deposit", amount: amount, date: "Just now", isPositive: true
      }, ...prev]);
    } else if (modalConfig.type === 'investment') {
      if (balance < amount) {
        alert("Not enough balance for this investment!");
        return;
      }
      setBalance(prev => prev - amount);
      setInvestments(prev => prev + amount);
      setTransactions(prev => [{
        id: Date.now(), title: "New Investment", category: "Investment", amount: amount, date: "Just now", isPositive: false
      }, ...prev]);
    } else if (modalConfig.type === 'subscription') {
      if (balance < amount) {
        alert("Not enough balance to pay for this subscription!");
        return;
      }
      setBalance(prev => prev - amount);
      setSubscriptions(prev => prev + amount);
      setTransactions(prev => [{
        id: Date.now(), title: "Subscription Payment", category: "Services", amount: amount, date: "Just now", isPositive: false
      }, ...prev]);
    }

    setModalConfig({ isOpen: false, type: '', title: '' });
    setAmountInput('');
  };

  return (
    <div className="animate-fade-in" style={styles.page}>
      <div className="container">
        <div style={styles.header}>
          <div>
            <h1 style={styles.title}>Welcome back, <span className="text-gradient">{userName}</span></h1>
            <p style={styles.subtitle}>Here is what's happening with your finances today.</p>
          </div>
          <div style={styles.actionButtons}>
            <button className="btn-outline" onClick={() => openModal('subscription', 'Add Subscription')}>Add Sub</button>
            <button className="btn-outline" onClick={() => openModal('expense', 'Add Expense')}>Add Expense</button>
            <button className="btn-outline" onClick={() => openModal('investment', 'Add Investment')}>Add Invest</button>
            <button className="btn-primary" onClick={() => openModal('funds', 'Add Funds')}>Add Funds</button>
          </div>
        </div>

        {/* Stats Row */}
        <div style={styles.statsGrid}>
          <StatCard 
            title="Total Balance" 
            amount={`₹${balance.toLocaleString('en-IN', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`} 
            trend={balance > 0 ? "+0.0%" : "0.0%"} 
            isPositive={balance >= 0} 
            icon={<DollarSign size={24} color="var(--accent-color)" />} 
          />
          <StatCard 
            title="Monthly Spending" 
            amount={`₹${spending.toLocaleString('en-IN', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`} 
            trend={spending > 0 ? "+0.0%" : "0.0%"} 
            isPositive={false} 
            icon={<CreditCard size={24} color="#3b82f6" />} 
          />
          <StatCard 
            title="Investments" 
            amount={`₹${investments.toLocaleString('en-IN', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`} 
            trend={investments > 0 ? "+0.0%" : "0.0%"} 
            isPositive={true} 
            icon={<PieChart size={24} color="#f59e0b" />} 
          />
          <StatCard 
            title="Active Subscriptions" 
            amount={`₹${subscriptions.toLocaleString('en-IN', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`} 
            trend={subscriptions > 0 ? "+0.0%" : "0.0%"} 
            isPositive={false} 
            icon={<Activity size={24} color="#ef4444" />} 
          />
        </div>

        {/* Main Content Area */}
        <div className="dashboard-main-grid" style={styles.mainGrid}>
          {/* Mock Chart Area */}
          <div className="glass-panel" style={styles.chartSection}>
            <h3 style={styles.sectionTitle}>Portfolio Performance</h3>
            <div style={styles.mockChart}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="name" stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `₹${value}`} />
                  <Tooltip contentStyle={{ backgroundColor: 'var(--bg-color)', border: '1px solid var(--glass-border)', borderRadius: '8px' }} />
                  <Area type="monotone" dataKey="value" stroke="#10b981" fillOpacity={1} fill="url(#colorValue)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Recent Transactions */}
          <div className="glass-panel" style={styles.transactionsSection}>
            <div style={styles.txHeader}>
              <h3 style={styles.sectionTitle}>Recent Transactions</h3>
              {transactions.length > 0 && <a href="#" style={{color: 'var(--accent-color)', fontSize: '0.875rem'}}>View All</a>}
            </div>
            
            <div style={styles.txList}>
              {transactions.length === 0 ? (
                <div style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: '2rem 0', fontSize: '0.9rem' }}>
                  No transactions yet. Add funds to get started!
                </div>
              ) : (
                transactions.slice(0, 5).map(tx => (
                  <TransactionItem 
                    key={tx.id}
                    title={tx.title} 
                    category={tx.category} 
                    amount={tx.isPositive ? `+₹${tx.amount.toLocaleString('en-IN', {minimumFractionDigits: 2, maximumFractionDigits: 2})}` : `-₹${tx.amount.toLocaleString('en-IN', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`} 
                    date={tx.date} 
                    isPositive={tx.isPositive}
                  />
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Modal */}
      {modalConfig.isOpen && (
        <div style={styles.modalOverlay}>
          <div className="glass-panel animate-fade-in" style={styles.modalContent}>
            <h3 style={{ marginBottom: '1.5rem', fontSize: '1.25rem' }}>{modalConfig.title}</h3>
            
            <div style={styles.modalInputGroup}>
              <span style={styles.currencySymbol}>₹</span>
              <input 
                type="number" 
                value={amountInput} 
                onChange={(e) => setAmountInput(e.target.value)}
                placeholder="0.00"
                className="input-field" 
                style={styles.modalInput}
                autoFocus
              />
            </div>

            <div style={styles.modalActions}>
              <button 
                className="btn-outline" 
                style={{ flex: 1 }} 
                onClick={() => setModalConfig({ isOpen: false, type: '', title: '' })}
              >
                Cancel
              </button>
              <button 
                className="btn-primary" 
                style={{ flex: 1 }} 
                onClick={handleModalSubmit}
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const StatCard = ({ title, amount, trend, isPositive, icon }) => (
  <div className="glass-panel" style={styles.statCard}>
    <div style={styles.statHeader}>
      <span style={styles.statTitle}>{title}</span>
      <div style={styles.iconBox}>{icon}</div>
    </div>
    <div style={styles.statAmount}>{amount}</div>
    <div style={{...styles.trend, color: isPositive ? 'var(--accent-color)' : '#ef4444'}}>
      {isPositive ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
      <span>{trend} from last month</span>
    </div>
  </div>
);

const TransactionItem = ({ title, category, amount, date, isPositive }) => (
  <div style={styles.txItem}>
    <div style={styles.txLeft}>
      <div style={styles.txAvatar}>{title.charAt(0)}</div>
      <div>
        <div style={styles.txTitle}>{title}</div>
        <div style={styles.txCategory}>{category}</div>
      </div>
    </div>
    <div style={styles.txRight}>
      <div style={{...styles.txAmount, color: isPositive ? 'var(--accent-color)' : 'var(--text-primary)'}}>
        {amount}
      </div>
      <div style={styles.txDate}>{date}</div>
    </div>
  </div>
);

const styles = {
  page: {
    padding: '8rem 0 4rem 0', // Account for navbar
    minHeight: '100vh',
    position: 'relative',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '2.5rem',
    flexWrap: 'wrap',
    gap: '1.5rem',
  },
  title: {
    fontSize: '2rem',
    marginBottom: '0.25rem',
  },
  subtitle: {
    color: 'var(--text-secondary)',
  },
  actionButtons: {
    display: 'flex',
    gap: '0.75rem',
    flexWrap: 'wrap',
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
    gap: '1.5rem',
    marginBottom: '2rem',
  },
  statCard: {
    padding: '1.5rem',
  },
  statHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '1rem',
  },
  statTitle: {
    color: 'var(--text-secondary)',
    fontSize: '0.875rem',
    fontWeight: '500',
  },
  iconBox: {
    width: '40px',
    height: '40px',
    background: 'var(--glass-bg)',
    border: '1px solid var(--glass-border)',
    borderRadius: '10px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  statAmount: {
    fontSize: '1.75rem',
    fontWeight: '700',
    marginBottom: '0.5rem',
  },
  trend: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.25rem',
    fontSize: '0.85rem',
    fontWeight: '500',
  },
  mainGrid: {
    display: 'grid',
    gridTemplateColumns: '2fr 1fr',
    gap: '1.5rem',
  },
  chartSection: {
    padding: '1.5rem',
    display: 'flex',
    flexDirection: 'column',
    minHeight: '400px',
  },
  sectionTitle: {
    fontSize: '1.1rem',
    marginBottom: '1.5rem',
  },
  mockChart: {
    flex: 1,
    border: '1px dashed var(--glass-border)',
    borderRadius: '8px',
    display: 'flex',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    padding: '1rem',
    position: 'relative',
    overflow: 'hidden',
  },
  bar: {
    flex: 1,
    background: 'linear-gradient(to top, var(--accent-color), rgba(16,185,129,0.1))',
    borderRadius: '4px 4px 0 0',
  },
  transactionsSection: {
    padding: '1.5rem',
  },
  txHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '1.5rem',
  },
  txList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.25rem',
  },
  txItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  txLeft: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
  },
  txAvatar: {
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    background: 'var(--glass-bg)',
    border: '1px solid var(--glass-border)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: '600',
    color: 'var(--text-secondary)',
  },
  txTitle: {
    fontWeight: '500',
    fontSize: '0.95rem',
    marginBottom: '0.1rem',
  },
  txCategory: {
    color: 'var(--text-secondary)',
    fontSize: '0.8rem',
  },
  txRight: {
    textAlign: 'right',
  },
  txAmount: {
    fontWeight: '600',
    fontSize: '0.95rem',
    marginBottom: '0.1rem',
  },
  txDate: {
    color: 'var(--text-secondary)',
    fontSize: '0.8rem',
  },
  modalOverlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(15, 23, 42, 0.4)',
    backdropFilter: 'blur(4px)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
  },
  modalContent: {
    width: '100%',
    maxWidth: '400px',
    padding: '2rem',
    background: 'var(--bg-color)',
    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
  },
  modalInputGroup: {
    position: 'relative',
    marginBottom: '2rem',
  },
  currencySymbol: {
    position: 'absolute',
    left: '1rem',
    top: '50%',
    transform: 'translateY(-50%)',
    color: 'var(--text-secondary)',
    fontSize: '1.25rem',
    fontWeight: '500',
    zIndex: 2,
  },
  modalInput: {
    paddingLeft: '2.5rem',
    fontSize: '1.5rem',
    fontWeight: '600',
    height: '60px',
  },
  modalActions: {
    display: 'flex',
    gap: '1rem',
  }
};

export default DashboardPage;
