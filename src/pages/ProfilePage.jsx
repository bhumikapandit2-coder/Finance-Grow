import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Briefcase, DollarSign, Settings, Save, AlertCircle } from 'lucide-react';

const ProfilePage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    occupation: '',
    salary: '',
    currency: 'INR',
    theme: 'dark'
  });
  const [saved, setSaved] = useState(false);

  const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser') || '{}');
  const userName = localStorage.getItem('userName') || 'User';
  const userKey = `financeData_${loggedInUser.email || userName}`;

  useEffect(() => {
    if (!loggedInUser.email && !localStorage.getItem('userName')) {
      navigate('/login');
      return;
    }
    
    const existingData = JSON.parse(localStorage.getItem(userKey));
    if (existingData && existingData.profile) {
      setFormData({
        name: loggedInUser.name || userName,
        email: loggedInUser.email || '',
        occupation: existingData.profile.occupation || '',
        salary: existingData.profile.salary || '',
        currency: existingData.profile.currency || 'INR',
        theme: existingData.profile.theme || 'dark'
      });
    } else {
      // Not onboarded yet
      navigate('/onboarding');
    }
  }, [navigate, loggedInUser.email, loggedInUser.name, userName, userKey]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setSaved(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const existingData = JSON.parse(localStorage.getItem(userKey)) || {};
    const updatedData = {
      ...existingData,
      profile: {
        occupation: formData.occupation,
        salary: parseFloat(formData.salary) || 0,
        currency: formData.currency,
        theme: formData.theme
      }
    };

    if (formData.theme === 'light') {
      document.body.classList.add('light-theme');
    } else {
      document.body.classList.remove('light-theme');
    }

    localStorage.setItem(userKey, JSON.stringify(updatedData));
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="animate-fade-in" style={styles.page}>
      <div className="container" style={styles.container}>
        <div className="glass-panel" style={styles.card}>
          <div style={styles.header}>
            <div style={styles.iconWrapper}>
              <Settings size={32} color="var(--accent-color)" />
            </div>
            <h2 style={styles.title}>Profile Settings</h2>
            <p style={styles.subtitle}>Manage your account preferences and details.</p>
          </div>

          <form onSubmit={handleSubmit} style={styles.form}>
            <div style={styles.row}>
              <div style={styles.inputGroup}>
                <label style={styles.label}>Name (Read-only)</label>
                <div style={styles.inputWrapper}>
                  <User size={18} style={styles.inputIcon} />
                  <input type="text" className="input-field" style={{...styles.inputWithIcon, opacity: 0.7}} value={formData.name} disabled />
                </div>
              </div>
              <div style={styles.inputGroup}>
                <label style={styles.label}>Email (Read-only)</label>
                <input type="text" className="input-field" style={{opacity: 0.7}} value={formData.email} disabled />
              </div>
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>Occupation / Business</label>
              <div style={styles.inputWrapper}>
                <Briefcase size={18} style={styles.inputIcon} />
                <input 
                  type="text" 
                  name="occupation"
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
                  <option value="dark">Dark Theme</option>
                  <option value="light">Light Theme</option>
                </select>
              </div>
            </div>

            <button type="submit" className="btn-primary" style={styles.submitBtn}>
              <Save size={18} />
              Save Changes
            </button>
            {saved && (
              <div style={styles.savedAlert}>
                <AlertCircle size={16} />
                Profile updated successfully!
              </div>
            )}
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
    maxWidth: '600px',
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
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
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
  },
  savedAlert: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.5rem',
    color: 'var(--accent-color)',
    marginTop: '0.5rem',
    fontSize: '0.9rem',
  }
};

export default ProfilePage;
