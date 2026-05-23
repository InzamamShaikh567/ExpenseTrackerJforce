import { useState, useEffect } from 'react';
import axios from 'axios';
import { useLocation } from 'react-router-dom';

function UpdateExpense({ user }) {
  const location = useLocation();
  const [updateForm, setUpdateForm] = useState({
    id: '',
    name: '',
    amount: '',
    date: '',
    description: ''
  });
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (location.state && location.state.expense) {
      const { id, name, amount, date, description } = location.state.expense;
      // Format date to yyyy-mm-dd for input type="date"
      const formattedDate = new Date(date).toISOString().split('T')[0];
      setUpdateForm({ id, name, amount, date: formattedDate, description });
    }
  }, [location.state]);

  const handleUpdateChange = (e) => {
    setUpdateForm({ ...updateForm, [e.target.name]: e.target.value });
  };

  const handleUpdateSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:5000/api/expenses/${updateForm.id}`, { ...updateForm, userId: user.id });
      setMessage('Expense updated successfully!');
      // Optional: Clear form or redirect back
    } catch (err) {
      console.error(err);
      setMessage('Error updating expense. Ensure ID is correct.');
    }
  };

  return (
    <div className="form-container">
      <h2>Update Expense</h2>
      <p style={{ fontSize: '0.8rem', color: '#888' }}>Enter the ID of the expense to update.</p>
      {message && <p className="message" style={{ textAlign: 'center', color: 'green' }}>{message}</p>}
      <form onSubmit={handleUpdateSubmit}>
        <div className="form-group">
          <label>Expense ID:</label>
          <input type="number" name="id" value={updateForm.id} onChange={handleUpdateChange} required readOnly={!!location.state?.expense} />
        </div>
        <div className="form-group">
          <label>Expense Name:</label>
          <input type="text" name="name" value={updateForm.name} onChange={handleUpdateChange} required />
        </div>
        <div className="form-group">
          <label>Amount:</label>
          <input type="number" name="amount" value={updateForm.amount} onChange={handleUpdateChange} required />
        </div>
        <div className="form-group">
          <label>Date:</label>
          <input type="date" name="date" value={updateForm.date} onChange={handleUpdateChange} required />
        </div>
        <div className="form-group">
          <label>Description:</label>
          <textarea name="description" value={updateForm.description} onChange={handleUpdateChange} rows="4"></textarea>
        </div>
        <button type="submit" className="submit-btn">Update Expense</button>
      </form>
    </div>
  );
}

export default UpdateExpense;
