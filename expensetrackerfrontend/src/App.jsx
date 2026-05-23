import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Home from './components/Home';
import Login from './components/Login';
import Register from './components/Register';
import Welcome from './components/Welcome';
import AddExpense from './components/AddExpense';
import UpdateExpense from './components/UpdateExpense';
import ViewExpense from './components/ViewExpense';
import ExpenseList from './components/ExpenseList';
import AdminUsers from './components/AdminUsers';
import AdminExpenses from './components/AdminExpenses';
import Navbar from './components/Navbar';
import './App.css';

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  return (
    <Router>
      <div className="app-container">
        <Navbar user={user} onLogout={handleLogout} />
        <div className="content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={!user ? <Login onLogin={handleLogin} /> : <Navigate to="/welcome" />} />
            <Route path="/register" element={!user ? <Register /> : <Navigate to="/welcome" />} />
            <Route path="/welcome" element={user ? <Welcome user={user} /> : <Navigate to="/login" />} />
            <Route path="/add-expense" element={user ? <AddExpense user={user} /> : <Navigate to="/login" />} />
            <Route path="/update-expense" element={user ? <UpdateExpense user={user} /> : <Navigate to="/login" />} />
            <Route path="/view-expense" element={user ? <ViewExpense /> : <Navigate to="/login" />} />
            <Route path="/expense-list" element={user ? <ExpenseList user={user} /> : <Navigate to="/login" />} />
            <Route path="/admin/users" element={user?.isAdmin ? <AdminUsers user={user} /> : <Navigate to="/" />} />
            <Route path="/admin/expenses" element={user?.isAdmin ? <AdminExpenses user={user} /> : <Navigate to="/" />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
