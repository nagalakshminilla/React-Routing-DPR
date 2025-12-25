import React from 'react';
import { Link } from 'react-router-dom';
import { auth } from '../utils/auth';

const Navbar = () => {
  console.log('Navbar rendering'); // Debug log
  
  const isLoggedIn = auth.isLoggedIn();
  
  return (
    <nav style={styles.navbar}>
      <div style={styles.container}>
        <div style={styles.logo}>
          <Link to="/" style={styles.logoLink}>
            Todo App
          </Link>
        </div>
        
        <div style={styles.links}>
          <Link to="/" style={styles.link}>
            Home
          </Link>
          
          {isLoggedIn ? (
            <>
              <Link to="/todos" style={styles.link}>
                Todos
              </Link>
              <button 
                onClick={() => {
                  auth.logout();
                  window.location.href = '/login';
                }}
                style={styles.logoutButton}
              >
                Logout
              </button>
            </>
          ) : (
            <Link to="/login" style={styles.link}>
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

const styles = {
  navbar: {
    backgroundColor: '#001529',
    padding: '0 20px',
    height: '60px',
    display: 'flex',
    alignItems: 'center',
  },
  container: {
    maxWidth: '1200px',
    width: '100%',
    margin: '0 auto',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logo: {
    fontSize: '20px',
    fontWeight: 'bold',
  },
  logoLink: {
    color: 'white',
    textDecoration: 'none',
  },
  links: {
    display: 'flex',
    gap: '20px',
    alignItems: 'center',
  },
  link: {
    color: 'white',
    textDecoration: 'none',
    padding: '8px 12px',
    borderRadius: '4px',
    transition: 'background-color 0.3s',
  },
  logoutButton: {
    backgroundColor: '#ff4d4f',
    color: 'white',
    border: 'none',
    padding: '8px 16px',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '14px',
  },
};

export default Navbar;