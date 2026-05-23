import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function AdminExpenses({ user }) {
  const [expenses, setExpenses] = useState([]);
  const navigate = useNavigate();

  const fetchExpenses = useCallback(async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/expenses/all');
      setExpenses(response.data);
    } catch (err) {
      console.error('Error fetching expenses:', err);
    }
  }, []);

  useEffect(() => {
    fetchExpenses();
  }, [fetchExpenses]);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this expense?')) {
      try {
        await axios.delete(`http://localhost:5000/api/expenses/${id}?userId=${user.id}`);
        fetchExpenses();
      } catch (err) {
        console.error('Error deleting expense:', err);
        alert('Failed to delete expense');
      }
    }
  };

  const handleUpdate = (expense) => {
    navigate('/update-expense', { state: { expense } });
  };

  const handleView = (expense) => {
    navigate('/view-expense', { state: { expense } });
  };

  return (
    <div className="expense-list-container">
      <h1>All Expenses (Admin)</h1>
      {expenses.length === 0 ? (
        <p style={{ textAlign: 'center' }}>No expenses found.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Expense Name</th>
              <th>Amount</th>
              <th>Date</th>
              <th>User ID</th>
              <th>Username</th>
              <th>Description</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {expenses.map((expense) => (
              <tr key={expense.id}>
                <td>{expense.id}</td>
                <td>{expense.name}</td>
                <td>${Number(expense.amount).toFixed(2)}</td>
                <td>{new Date(expense.date).toLocaleDateString()}</td>
                <td>{expense.user_id}</td>
                <td>{expense.username}</td>
                <td>{expense.description}</td>
                <td>
                  <button onClick={() => handleView(expense)} className="action-btn view-btn">View</button>
                  <button onClick={() => handleUpdate(expense)} className="action-btn update-btn">Update</button>
                  <button onClick={() => handleDelete(expense.id)} className="action-btn delete-btn">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default AdminExpenses;
