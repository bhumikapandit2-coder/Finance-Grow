import { Link, useLocation } from 'react-router-dom';
import { Wallet, LogIn, LineChart } from 'lucide-react';

const Navbar = () => {
  const location = useLocation();
  const isAuthenticated = !!localStorage.getItem('loggedInUser');

  return (
    <nav className="glass-panel" style={styles.navbar}>
      <div className="container" style={styles.navContainer}>
        <Link to="/" style={styles.logo}>
          <Wallet size={28} color="var(--accent-color)" />
          <span className="text-gradient">Finance Grow</span>
        </Link>
        
        <div style={styles.links}>
          <Link to="/" style={styles.link}>Home</Link>
          <Link to="#features" style={styles.link}>Features</Link>
          {isAuthenticated ? (
            <>
              <Link to="/dashboard" style={styles.link}>
                <LineChart size={18} style={{ marginRight: '8px' }} />
                Dashboard
              </Link>
              <Link to="/transactions" style={styles.link}>Transactions</Link>
              <Link to="/budget" style={styles.link}>Budget</Link>
            </>
          ) : (
            <Link to="/dashboard" style={styles.link}>
              <LineChart size={18} style={{ marginRight: '8px' }} />
              Dashboard
            </Link>
          )}
          {!isAuthenticated ? (
            <Link to="/login" style={styles.loginBtn}>
              <LogIn size={18} style={{ marginRight: '8px' }} />
              Sign In
            </Link>
          ) : (
            <div style={{display: 'flex', gap: '1rem'}}>
              <Link to="/profile" style={styles.link}>Profile</Link>
              <Link to="/login" style={styles.loginBtn} onClick={() => {
                localStorage.removeItem('loggedInUser');
                localStorage.removeItem('userName');
              }}>Logout</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

const styles = {
  navbar: {
    position: 'fixed',
    top: '1rem',
    left: '50%',
    transform: 'translateX(-50%)',
    width: 'calc(100% - 4rem)',
    maxWidth: '1200px',
    zIndex: 100,
    padding: '1rem 0',
  },
  navContainer: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    fontSize: '1.5rem',
    fontWeight: '700',
  },
  links: {
    display: 'flex',
    alignItems: 'center',
    gap: '2rem',
  },
  link: {
    color: 'var(--text-secondary)',
    fontWeight: '500',
    transition: 'color 0.3s ease',
    display: 'flex',
    alignItems: 'center',
  },
  loginBtn: {
    display: 'flex',
    alignItems: 'center',
    background: 'var(--glass-bg)',
    border: '1px solid var(--glass-border)',
    padding: '0.5rem 1.25rem',
    borderRadius: '20px',
    color: 'var(--text-primary)',
    fontWeight: '500',
    transition: 'all 0.3s ease',
  }
};

export default Navbar;
