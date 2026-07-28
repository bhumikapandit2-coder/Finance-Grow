const Footer = () => {
  return (
    <footer style={styles.footer}>
      <div className="container" style={styles.container}>
        <div style={styles.content}>
          <div style={styles.brand}>
            <h3 className="text-gradient" style={styles.title}>Finance Grow</h3>
            <p style={styles.text}>Your portfolio's best friend. Premium financial tracking and analytics designed for the modern web.</p>
          </div>
          <div style={styles.linksContainer}>
            <div style={styles.column}>
              <h4 style={styles.colTitle}>Product</h4>
              <a href="#" style={styles.link}>Features</a>
              <a href="#" style={styles.link}>Pricing</a>
              <a href="#" style={styles.link}>Security</a>
            </div>
            <div style={styles.column}>
              <h4 style={styles.colTitle}>Contact Me</h4>
              <a href="mailto:bhumikapandit2@gmail.com" style={styles.link}>📧 bhumikapandit2@gmail.com</a>
              <a href="tel:+918171272780" style={styles.link}>📞 +91 8171272780</a>
            </div>
          </div>
        </div>
        <div style={styles.bottom}>
          <p style={styles.text}>&copy; {new Date().getFullYear()} Finance Grow. Designed & Developed by <strong>Bhumika</strong>.</p>
        </div>
      </div>
    </footer>
  );
};

const styles = {
  footer: {
    borderTop: '1px solid var(--glass-border)',
    padding: '4rem 0 2rem 0',
    marginTop: '6rem',
    background: 'rgba(0,0,0,0.2)',
  },
  container: {
    display: 'flex',
    flexDirection: 'column',
    gap: '3rem',
  },
  content: {
    display: 'flex',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: '2rem',
  },
  brand: {
    maxWidth: '400px',
  },
  title: {
    fontSize: '1.5rem',
    marginBottom: '1rem',
  },
  text: {
    color: 'var(--text-secondary)',
    fontSize: '0.9rem',
    lineHeight: '1.6',
  },
  linksContainer: {
    display: 'flex',
    gap: '4rem',
  },
  column: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  colTitle: {
    color: 'var(--text-primary)',
    fontSize: '1rem',
    fontWeight: '600',
  },
  link: {
    color: 'var(--text-secondary)',
    fontSize: '0.9rem',
    transition: 'color 0.2s ease',
  },
  bottom: {
    borderTop: '1px solid var(--glass-border)',
    paddingTop: '2rem',
    textAlign: 'center',
  }
};

export default Footer;
