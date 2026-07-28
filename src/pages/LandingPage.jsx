import { Link } from 'react-router-dom';
import { ArrowRight, TrendingUp, Shield, Zap } from 'lucide-react';

const LandingPage = () => {
  return (
    <div className="animate-fade-in" style={styles.page}>
      {/* Hero Section */}
      <section style={styles.hero}>
        <div className="container" style={styles.heroContent}>
          <div style={styles.badge}>
            <span style={styles.badgeText}>New</span> The ultimate financial toolkit
          </div>
          <h1 style={styles.title}>
            Grow Your Wealth With <br/>
            <span className="text-gradient">Intelligent Analytics</span>
          </h1>
          <p style={styles.subtitle}>
            Take control of your financial future with premium tracking, AI-driven insights, and beautiful visualizations that make managing money a joy.
          </p>
          <div style={styles.ctaGroup}>
            <Link to="/login" className="btn-primary" style={styles.mainCta}>
              Get Started Free
              <ArrowRight size={20} />
            </Link>
            <a href="#features" className="btn-outline">
              View Features
            </a>
          </div>
        </div>
        
        {/* Abstract Background Element */}
        <div style={styles.glowBlob}></div>
      </section>

      {/* Features Section */}
      <section id="features" style={styles.features}>
        <div className="container">
          <div style={styles.sectionHeader}>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Everything you need to <span className="text-gradient">succeed</span></h2>
            <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
              We've built the most comprehensive financial tracking platform so you can focus on what matters: growing your net worth.
            </p>
          </div>

          <div style={styles.grid}>
            <FeatureCard 
              icon={<TrendingUp size={32} color="var(--accent-color)" />}
              title="Advanced Analytics"
              desc="Deep dive into your spending habits and investment growth with interactive, real-time charts."
            />
            <FeatureCard 
              icon={<Shield size={32} color="#3b82f6" />}
              title="Bank-Grade Security"
              desc="Your data is encrypted with 256-bit AES encryption. We never sell your data to third parties."
            />
            <FeatureCard 
              icon={<Zap size={32} color="#f59e0b" />}
              title="Lightning Fast"
              desc="Experience a blazingly fast interface that updates in real-time without page reloads."
            />
          </div>
        </div>
      </section>
    </div>
  );
};

const FeatureCard = ({ icon, title, desc }) => (
  <div className="glass-panel" style={styles.card}>
    <div style={styles.iconWrapper}>{icon}</div>
    <h3 style={styles.cardTitle}>{title}</h3>
    <p style={styles.cardDesc}>{desc}</p>
  </div>
);

const styles = {
  page: {
    paddingTop: '6rem', // Space for fixed navbar
  },
  hero: {
    minHeight: '80vh',
    display: 'flex',
    alignItems: 'center',
    position: 'relative',
    overflow: 'hidden',
  },
  heroContent: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
    zIndex: 10,
    position: 'relative',
  },
  badge: {
    background: 'rgba(16, 185, 129, 0.1)',
    border: '1px solid rgba(16, 185, 129, 0.2)',
    padding: '0.25rem 1rem',
    borderRadius: '20px',
    color: 'var(--text-secondary)',
    fontSize: '0.875rem',
    marginBottom: '2rem',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
  },
  badgeText: {
    color: 'var(--accent-color)',
    fontWeight: '600',
    textTransform: 'uppercase',
    fontSize: '0.75rem',
    letterSpacing: '0.05em',
  },
  title: {
    fontSize: '4.5rem',
    marginBottom: '1.5rem',
    letterSpacing: '-0.02em',
  },
  subtitle: {
    fontSize: '1.25rem',
    color: 'var(--text-secondary)',
    maxWidth: '700px',
    marginBottom: '3rem',
  },
  ctaGroup: {
    display: 'flex',
    gap: '1rem',
    alignItems: 'center',
  },
  mainCta: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
  },
  glowBlob: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: '600px',
    height: '600px',
    background: 'radial-gradient(circle, rgba(16, 185, 129, 0.15) 0%, transparent 70%)',
    zIndex: 1,
    pointerEvents: 'none',
  },
  features: {
    padding: '8rem 0',
  },
  sectionHeader: {
    textAlign: 'center',
    marginBottom: '5rem',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '2rem',
  },
  card: {
    padding: '2.5rem',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    cursor: 'default',
  },
  iconWrapper: {
    width: '64px',
    height: '64px',
    borderRadius: '16px',
    background: 'var(--glass-bg)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '1.5rem',
    border: '1px solid var(--glass-border)',
  },
  cardTitle: {
    fontSize: '1.25rem',
    marginBottom: '1rem',
  },
  cardDesc: {
    color: 'var(--text-secondary)',
    lineHeight: '1.6',
  }
};

export default LandingPage;
