import React from 'react';

function Footer() {
  const footerStyle = {
    backgroundColor: '#2C1810',
    color: '#F5E6D3',
    textAlign: 'center',
    padding: '2.5rem',
    marginTop: '3rem',
    borderTop: '5px solid #8B4513',
    boxShadow: '0 -4px 6px rgba(0,0,0,0.3)'
  };

  const h3Style = {
    marginTop: 0,
    marginBottom: '1rem',
    color: '#FFD700',
    fontSize: '1.8rem',
    fontFamily: "'Georgia', 'Times New Roman', serif",
    fontWeight: 'bold',
    letterSpacing: '1px'
  };

  const pStyle = {
    marginBottom: 0,
    fontStyle: 'italic',
    fontSize: '1.2rem',
    fontFamily: "'Georgia', 'Times New Roman', serif"
  };

  return (
    <footer style={footerStyle}>
      <h3 style={h3Style}>Moral of the Story</h3>
      <p style={pStyle}>
        Respect other people's own things and property.
      </p>
    </footer>
  );
}

export default Footer;