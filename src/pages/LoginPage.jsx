import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Wallet, Mail, Lock, ArrowRight } from 'lucide-react';

const LoginPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
  e.preventDefault();
  setIsLoading(true);

  const users = JSON.parse(localStorage.getItem("users")) || [];

  if (isLogin) {
    const normalizedEmail = email.trim().toLowerCase();
    const user = users.find((u) => u.email.toLowerCase() === normalizedEmail);

    if (!user) {
      setIsLoading(false);
      alert("Account not found. Please Sign Up first.");
      return;
    }

    localStorage.setItem("userName", user.name);
    localStorage.setItem("loggedInUser", JSON.stringify(user));

    const userKey = `financeData_${user.email || user.name}`;
    const financeData = JSON.parse(localStorage.getItem(userKey));

    setIsLoading(false);
    if (financeData && financeData.onboarded) {
      navigate("/dashboard");
    } else {
      navigate("/onboarding");
    }
  } else {
    // SIGNUP
    const normalizedEmail = email.trim().toLowerCase();
    const alreadyExists = users.some((u) => u.email.toLowerCase() === normalizedEmail);

    if (alreadyExists) {
      setIsLoading(false);
      setIsLogin(true);
      alert("Email already exists. Please Login.");
      return;
    }

    const newUser = {
      name: name.trim(),
      email: normalizedEmail
    };

    users.push(newUser);

    localStorage.setItem("users", JSON.stringify(users));

    alert("Signup Successful. Please Login.");

    setIsLoading(false);

    setIsLogin(true);
    setName("");
    setEmail("");
  }
};

  const handleSocialLogin = (provider) => {
    setIsLoading(true);
    const userName = `${provider} User`;
    const userKey = `financeData_${userName}`;
    const financeData = JSON.parse(localStorage.getItem(userKey));

    localStorage.setItem('userName', userName);
    localStorage.setItem('loggedInUser', JSON.stringify({ name: userName, email: '' }));
    setIsLoading(false);
    
    if (financeData && financeData.onboarded) {
      navigate('/dashboard');
    } else {
      navigate('/onboarding');
    }
  };

  return (
    <div className="animate-fade-in" style={styles.page}>
      <div style={styles.backgroundEffect}></div>
      
      <div className="container" style={styles.container}>
        <div className="glass-panel" style={styles.authCard}>
          <div style={styles.header}>
            <div style={styles.logoWrapper}>
              <Wallet size={32} color="var(--accent-color)" />
            </div>
            <h2 style={styles.title}>{isLogin ? 'Welcome back' : 'Create an account'}</h2>
            <p style={styles.subtitle}>
              {isLogin ? 'Enter your details to access your account.' : 'Start your financial journey today.'}
            </p>
          </div>

          <form onSubmit={handleSubmit} style={styles.form}>
            {!isLogin && (
              <div style={styles.inputGroup}>
                <label style={styles.label}>Full Name</label>
                <div style={styles.inputWrapper}>
                  <input type="text" placeholder="John Doe" className="input-field" style={styles.input} value={name} onChange={(e) => setName(e.target.value)} required />
                </div>
              </div>
            )}
            
            <div style={styles.inputGroup}>
              <label style={styles.label}>Email Address</label>
              <div style={styles.inputWrapper}>
                <Mail size={18} style={styles.inputIcon} />
                <input type="email" placeholder="john@example.com" className="input-field" style={styles.inputWithIcon} value={email} onChange={(e) => setEmail(e.target.value)} required />
              </div>
            </div>

            <div style={styles.inputGroup}>
              <div style={styles.labelRow}>
                <label style={styles.label}>Password</label>
                {isLogin && <a href="#" style={styles.forgotLink}>Forgot password?</a>}
              </div>
              <div style={styles.inputWrapper}>
                <Lock size={18} style={styles.inputIcon} />
                <input type="password" placeholder="••••••••" className="input-field" style={styles.inputWithIcon} required />
              </div>
            </div>

            <button type="submit" className="btn-primary" style={styles.submitBtn} disabled={isLoading}>
              {isLoading ? (
                <span style={styles.loader}></span>
              ) : (
                <>
                  {isLogin ? 'Sign In' : 'Sign Up'}
                  <ArrowRight size={18} />
                </>
              )}
            </button>
          </form>

          <div style={styles.divider}>
            <span style={styles.dividerLine}></span>
            <span style={styles.dividerText}>or continue with</span>
            <span style={styles.dividerLine}></span>
          </div>

          <div style={styles.socialAuth}>
            <button type="button" className="btn-outline" style={styles.socialBtn} onClick={() => handleSocialLogin('Google')} disabled={isLoading}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              Google
            </button>
            <button type="button" className="btn-outline" style={styles.socialBtn} onClick={() => handleSocialLogin('Github')} disabled={isLoading}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.2c3 0 6-2 6-5.6.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.6 3 5.5 6 5.6-.6.6-1 1.5-1 2.8V22"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg>
              GitHub
            </button>
          </div>

          <p style={styles.toggleText}>
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <button type="button" onClick={() => setIsLogin(!isLogin)} style={styles.toggleBtn}>
              {isLogin ? 'Sign up' : 'Log in'}
            </button>
          </p>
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
    position: 'relative',
    padding: '6rem 0 2rem 0',
  },
  backgroundEffect: {
    position: 'absolute',
    top: '0',
    left: '0',
    right: '0',
    bottom: '0',
    background: 'radial-gradient(circle at 50% 0%, rgba(16, 185, 129, 0.15) 0%, transparent 60%)',
    zIndex: 0,
    pointerEvents: 'none',
  },
  container: {
    position: 'relative',
    zIndex: 1,
    display: 'flex',
    justifyContent: 'center',
    width: '100%',
  },
  authCard: {
    width: '100%',
    maxWidth: '440px',
    padding: '3rem 2.5rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '2rem',
  },
  header: {
    textAlign: 'center',
  },
  logoWrapper: {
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
    fontSize: '0.95rem',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.25rem',
  },
  inputGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  },
  labelRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  label: {
    fontSize: '0.875rem',
    fontWeight: '500',
    color: 'var(--text-secondary)',
  },
  forgotLink: {
    fontSize: '0.8rem',
    color: 'var(--accent-color)',
    fontWeight: '500',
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
  input: {
    padding: '0.875rem 1rem',
  },
  inputWithIcon: {
    paddingLeft: '2.75rem',
  },
  submitBtn: {
    width: '100%',
    marginTop: '0.5rem',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '0.5rem',
    height: '48px',
  },
  loader: {
    width: '20px',
    height: '20px',
    border: '2px solid rgba(255,255,255,0.3)',
    borderTop: '2px solid #fff',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite',
  },
  divider: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
  },
  dividerLine: {
    flex: 1,
    height: '1px',
    background: 'var(--glass-border)',
  },
  dividerText: {
    color: 'var(--text-secondary)',
    fontSize: '0.85rem',
  },
  socialAuth: {
    display: 'flex',
    gap: '1rem',
  },
  socialBtn: {
    flex: 1,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '0.5rem',
    fontSize: '0.9rem',
  },
  toggleText: {
    textAlign: 'center',
    fontSize: '0.9rem',
    color: 'var(--text-secondary)',
    marginTop: '1rem',
  },
  toggleBtn: {
    color: 'var(--text-primary)',
    fontWeight: '600',
    textDecoration: 'underline',
    padding: 0,
  }
};

export default LoginPage;
