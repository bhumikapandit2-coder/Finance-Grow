import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Briefcase, DollarSign, Settings, ArrowRight } from 'lucide-react';

const OnboardingPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    occupation: '',
    salary: '',
    currency: 'INR',
    theme: 'dark'
  });

  const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser') || '{}');
  const userName = localStorage.getItem('userName') || 'User';
  const userKey = `financeData_${loggedInUser.email || userName}`;

  useEffect(() => {
    if (!loggedInUser.email && !localStorage.getItem('userName')) {
      navigate('/login');
      return;
    }
    
    // If already onboarded, redirect to dashboard
    const existingData = JSON.parse(localStorage.getItem(userKey));
    if (existingData && existingData.onboarded) {
      navigate('/dashboard');
    }
  }, [navigate, loggedInUser.email, userKey]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Initialize base finance data
    const existingData = JSON.parse(localStorage.getItem(userKey)) || {};
    
    const baseData = {
      ...existingData,
      onboarded: true,
      profile: {
        ...formData,
        salary: parseFloat(formData.salary) || 0
      },
      balance: existingData.balance || 0,
      spending: existingData.spending || 0,
      investments: existingData.investments || 0,
      subscriptions: existingData.subscriptions || 0,
      transactions: existingData.transactions || []
    };

    // Apply theme
    if (formData.theme === 'light') {
      document.body.classList.add('light-theme');
    } else {
      document.body.classList.remove('light-theme');
    }

    localStorage.setItem(userKey, JSON.stringify(baseData));
    navigate('/dashboard');
  };

  return (
    <div className="animate-fade-in" style={styles.page}>
      <div className="container" style={styles.container}>
        <div className="glass-panel" style={styles.card}>
          <div style={styles.header}>
            <div style={styles.iconWrapper}>
              <User size={32} color="var(--accent-color)" />
            </div>
            <h2 style={styles.title}>Complete Your Profile</h2>
            <p style={styles.subtitle}>Let's personalize your financial experience.</p>
          </div>

          <form onSubmit={handleSubmit} style={styles.form}>
            <div style={styles.inputGroup}>
              <label style={styles.label}>Occupation / Business</label>
              <div style={styles.inputWrapper}>
                <Briefcase size={18} style={styles.inputIcon} />
                <input 
                  type="text" 
                  name="occupation"
                  placeholder="Software Engineer, Freelancer, etc." 
                  className="input-field" 
                  style={styles.inputWithIcon} 
                  value={formData.occupation} 
                  onChange={handleChange} 
                  required 
                />
              </div>
            </div>

            <div style={styles.row}>
              <div style={styles.inputGroup}>
                <label style={styles.label}>Monthly Income</label>
                <div style={styles.inputWrapper}>
                  <DollarSign size={18} style={styles.inputIcon} />
                  <input 
                    type="number" 
                    name="salary"
                    placeholder="50000" 
                    className="input-field" 
                    style={styles.inputWithIcon} 
                    value={formData.salary} 
                    onChange={handleChange} 
                    required 
                  />
                </div>
              </div>

              <div style={styles.inputGroup}>
                <label style={styles.label}>Preferred Currency</label>
                <select 
                  name="currency" 
                  className="input-field" 
                  style={styles.select} 
                  value={formData.currency} 
                  onChange={handleChange}
                >
                  <option value="INR">₹ INR</option>
                  <option value="USD">$ USD</option>
                  <option value="EUR">€ EUR</option>
                  <option value="GBP">£ GBP</option>
                </select>
              </div>
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>App Theme</label>
              <div style={styles.inputWrapper}>
                <Settings size={18} style={styles.inputIcon} />
                <select 
                  name="theme" 
                  className="input-field" 
                  style={styles.inputWithIcon} 
                  value={formData.theme} 
                  onChange={handleChange}
                >
                  <option value="dark">Dark Theme (Default)</option>
                  <option value="light">Light Theme</option>
                </select>
              </div>
            </div>

            <button type="submit" className="btn-primary" style={styles.submitBtn}>
              Go to Dashboard
              <ArrowRight size={18} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

const styles = {
  page: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '6rem 0 2rem 0',
  },
  container: {
    display: 'flex',
    justifyContent: 'center',
    width: '100%',
  },
  card: {
    width: '100%',
    maxWidth: '500px',
    padding: '3rem 2.5rem',
  },
  header: {
    textAlign: 'center',
    marginBottom: '2rem',
  },
  iconWrapper: {
    width: '56px',
    height: '56px',
    background: 'rgba(16, 185, 129, 0.1)',
    borderRadius: '16px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto 1.5rem auto',
    border: '1px solid rgba(16, 185, 129, 0.2)',
  },
  title: {
    fontSize: '1.75rem',
    marginBottom: '0.5rem',
  },
  subtitle: {
    color: 'var(--text-secondary)',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.25rem',
  },
  row: {
    display: 'grid',
    gridTemplateColumns: '2fr 1fr',
    gap: '1rem',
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
  inputWrapper: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
  },
  inputIcon: {
    position: 'absolute',
    left: '1rem',
    color: 'var(--text-secondary)',
  },
  inputWithIcon: {
    paddingLeft: '2.75rem',
  },
  select: {
    padding: '0.875rem 1rem',
    appearance: 'none',
  },
  submitBtn: {
    width: '100%',
    marginTop: '1rem',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '0.5rem',
    height: '48px',
  }
};

export default OnboardingPage;
