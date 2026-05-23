import { useState } from 'react';
import axios from 'axios';

function AddExpense({ user }) {
  const [addForm, setAddForm] = useState({
    name: '',
    amount: '',
    date: '',
    description: ''
  });
  const [message, setMessage] = useState('');

  const handleAddChange = (e) => {
    setAddForm({ ...addForm, [e.target.name]: e.target.value });
  };

  const handleAddSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/expenses', { ...addForm, user_id: user.id });
      setMessage('Expense added successfully!');
      setAddForm({ name: '', amount: '', date: '', description: '' });
    } catch (err) {
      console.error(err);
      setMessage('Error adding expense.');
    }
  };

  return (
    <div className="form-container">
      <h2>Add New Expense</h2>
      {message && <p className="message" style={{ textAlign: 'center', color: 'green' }}>{message}</p>}
      <form onSubmit={handleAddSubmit}>
        <div className="form-group">
          <label>Expense Name:</label>
          <input type="text" name="name" value={addForm.name} onChange={handleAddChange} required />
        </div>
        <div className="form-group">
          <label>Amount:</label>
          <input type="number" name="amount" value={addForm.amount} onChange={handleAddChange} required />
        </div>
        <div className="form-group">
          <label>Date (dd-mm-yyyy):</label>
          <input type="date" name="date" value={addForm.date} onChange={handleAddChange} required />
        </div>
        <div className="form-group">
          <label>Description:</label>
          <textarea name="description" value={addForm.description} onChange={handleAddChange} rows="4"></textarea>
        </div>
        <button type="submit" className="submit-btn">Add Expense</button>
      </form>
    </div>
  );
}

export default AddExpense;
