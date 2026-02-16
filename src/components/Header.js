import React from 'react';

function Header() {
  const headerStyle = {
    backgroundColor: '#8B4513',
    color: '#FFD700',
    textAlign: 'center',
    padding: '3rem 2rem',
    borderBottom: '5px solid #654321',
    boxShadow: '0 4px 6px rgba(0,0,0,0.3)'
  };

  const h1Style = {
    margin: 0,
    fontSize: '3rem',
    fontFamily: "'Georgia', 'Times New Roman', serif",
    fontWeight: 'bold',
    textShadow: '2px 2px 4px rgba(0,0,0,0.5)',
    letterSpacing: '2px'
  };

  return (
    <header style={headerStyle}>
      <h1 style={h1Style}>Goldilocks and the Three Bears</h1>
    </header>
  );
}

export default Header;