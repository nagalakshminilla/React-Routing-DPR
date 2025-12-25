import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import Login from './pages/Login';
import Todos from './pages/Todos';
import TodoDetails from './pages/TodoDetails';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <div style={{ minHeight: 'calc(100vh - 80px)' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route 
            path="/todos" 
            element={
              <ProtectedRoute>
                <Todos />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/todos/:todoId" 
            element={
              <ProtectedRoute>
                <TodoDetails />
              </ProtectedRoute>
            } 
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;