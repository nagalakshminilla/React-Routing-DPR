import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  console.log('Home page rendering'); // Debug log
  
  return (
    <div style={styles.container}>
      <div style={styles.content}>
        <h1 style={styles.title}>Welcome to Home Page</h1>
        <p style={styles.text}>This is the home page accessible to all users.</p>
        <Link to="/login" style={styles.button}>
          Go to Login Page
        </Link>
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 'calc(100vh - 80px)',
    padding: '20px',
    backgroundColor: '#f0f2f5',
  },
  content: {
    textAlign: 'center',
    backgroundColor: 'white',
    padding: '40px',
    borderRadius: '10px',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    maxWidth: '600px',
    width: '100%',
  },
  title: {
    color: '#333',
    marginBottom: '20px',
  },
  text: {
    color: '#666',
    marginBottom: '30px',
    fontSize: '18px',
  },
  button: {
    display: 'inline-block',
    backgroundColor: '#1890ff',
    color: 'white',
    padding: '12px 30px',
    borderRadius: '5px',
    textDecoration: 'none',
    fontSize: '16px',
    fontWeight: 'bold',
    transition: 'background-color 0.3s',
  },
};

export default Home;