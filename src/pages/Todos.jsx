import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Todos = () => {
  console.log('Todos page rendering'); // Debug log
  
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/todos')
      .then(response => {
        if (!response.ok) throw new Error('Network response was not ok');
        return response.json();
      })
      .then(data => {
        setTodos(data.slice(0, 10)); // First 10 todos
        setLoading(false);
      })
      .catch(err => {
        setError('Failed to fetch todos');
        setLoading(false);
        console.error('Error:', err);
      });
  }, []);

  if (loading) {
    return (
      <div style={styles.container}>
        <div style={styles.loading}>
          <div className="loading-spinner"></div>
          <p>Loading todos...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div style={styles.container}>
        <div className="error-message">
          <h3>Error</h3>
          <p>{error}</p>
          <button 
            onClick={() => window.location.reload()}
            style={styles.retryButton}
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Todos</h1>
      <p style={styles.subtitle}>First 10 todos from JSONPlaceholder API</p>
      
      <div style={styles.todoList}>
        {todos.map(todo => (
          <Link 
            key={todo.id} 
            to={`/todos/${todo.id}`}
            style={{
              ...styles.todoItem,
              borderLeftColor: todo.completed ? '#4CAF50' : '#FF9800'
            }}
          >
            <div style={styles.todoHeader}>
              <span style={styles.todoId}>#{todo.id}</span>
              <span style={{
                ...styles.status,
                backgroundColor: todo.completed ? '#4CAF50' : '#FF9800'
              }}>
                {todo.completed ? 'Completed' : 'Pending'}
              </span>
            </div>
            <p style={styles.todoTitle}>{todo.title}</p>
            <div style={styles.clickHint}>Click to view details →</div>
          </Link>
        ))}
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: '20px',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  loading: {
    textAlign: 'center',
    padding: '40px',
  },
  retryButton: {
    backgroundColor: '#1890ff',
    color: 'white',
    border: 'none',
    padding: '10px 20px',
    borderRadius: '5px',
    cursor: 'pointer',
    marginTop: '10px',
  },
  title: {
    color: '#333',
    marginBottom: '10px',
  },
  subtitle: {
    color: '#666',
    marginBottom: '30px',
  },
  todoList: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: '20px',
  },
  todoItem: {
    backgroundColor: 'white',
    padding: '20px',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    textDecoration: 'none',
    color: 'inherit',
    borderLeft: '4px solid',
    transition: 'transform 0.2s',
  },
  todoHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '10px',
  },
  todoId: {
    color: '#999',
    fontSize: '14px',
  },
  status: {
    color: 'white',
    padding: '4px 12px',
    borderRadius: '20px',
    fontSize: '12px',
    fontWeight: 'bold',
  },
  todoTitle: {
    marginBottom: '10px',
    lineHeight: '1.5',
  },
  clickHint: {
    color: '#1890ff',
    fontSize: '12px',
    textAlign: 'right',
  },
};

export default Todos;