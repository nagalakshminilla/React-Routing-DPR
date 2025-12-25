import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const TodoDetails = () => {
  console.log('TodoDetails page rendering'); // Debug log
  
  const { todoId } = useParams();
  const navigate = useNavigate();
  const [todo, setTodo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!todoId) {
      setError('No todo ID provided');
      setLoading(false);
      return;
    }

    fetch(`https://jsonplaceholder.typicode.com/todos/${todoId}`)
      .then(response => {
        if (!response.ok) throw new Error('Todo not found');
        return response.json();
      })
      .then(data => {
        setTodo(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
        console.error('Error:', err);
      });
  }, [todoId]);

  if (loading) {
    return (
      <div style={styles.container}>
        <div style={styles.loading}>
          <div className="loading-spinner"></div>
          <p>Loading todo details...</p>
        </div>
      </div>
    );
  }

  if (error || !todo) {
    return (
      <div style={styles.container}>
        <div className="error-message">
          <h3>Error</h3>
          <p>{error || 'Todo not found'}</p>
          <button 
            onClick={() => navigate('/todos')}
            style={styles.backButton}
          >
            Back to Todos
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <button 
          onClick={() => navigate('/todos')}
          style={styles.backButton}
        >
          ← Back to Todos
        </button>
        
        <h1 style={styles.title}>Todo Details</h1>
        
        <div style={styles.details}>
          <div style={styles.detailRow}>
            <span style={styles.label}>ID:</span>
            <span style={styles.value}>#{todo.id}</span>
          </div>
          
          <div style={styles.detailRow}>
            <span style={styles.label}>User ID:</span>
            <span style={styles.value}>#{todo.userId}</span>
          </div>
          
          <div style={styles.detailRow}>
            <span style={styles.label}>Status:</span>
            <span style={{
              ...styles.status,
              backgroundColor: todo.completed ? '#4CAF50' : '#FF9800'
            }}>
              {todo.completed ? 'Completed' : 'Not Completed'}
            </span>
          </div>
          
          <div style={styles.titleContainer}>
            <h3 style={styles.titleLabel}>Title:</h3>
            <p style={styles.todoTitle}>{todo.title}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: '20px',
    maxWidth: '800px',
    margin: '0 auto',
  },
  loading: {
    textAlign: 'center',
    padding: '40px',
  },
  card: {
    backgroundColor: 'white',
    padding: '30px',
    borderRadius: '10px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
  },
  backButton: {
    backgroundColor: '#1890ff',
    color: 'white',
    border: 'none',
    padding: '8px 16px',
    borderRadius: '5px',
    cursor: 'pointer',
    marginBottom: '20px',
    fontSize: '14px',
  },
  title: {
    color: '#333',
    marginBottom: '30px',
    textAlign: 'center',
  },
  details: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  detailRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '15px',
    backgroundColor: '#f8f9fa',
    borderRadius: '5px',
  },
  label: {
    fontWeight: 'bold',
    color: '#555',
  },
  value: {
    color: '#333',
    fontWeight: 'bold',
  },
  status: {
    color: 'white',
    padding: '6px 16px',
    borderRadius: '20px',
    fontSize: '14px',
    fontWeight: 'bold',
  },
  titleContainer: {
    padding: '20px',
    backgroundColor: '#f8f9fa',
    borderRadius: '5px',
  },
  titleLabel: {
    color: '#555',
    marginBottom: '10px',
  },
  todoTitle: {
    fontSize: '18px',
    lineHeight: '1.6',
    color: '#333',
  },
};

export default TodoDetails;