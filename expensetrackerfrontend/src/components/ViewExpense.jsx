
import { useLocation, useNavigate } from 'react-router-dom';

function ViewExpense() {
  const location = useLocation();
  const navigate = useNavigate();
  const expense = location.state?.expense;

  if (!expense) {
    return (
      <div className="form-container">
        <h2>Expense Not Found</h2>
        <button onClick={() => navigate('/expense-list')} className="submit-btn">Back to List</button>
      </div>
    );
  }

  return (
    <div className="form-container">
      <h2>Expense Details</h2>
      <div className="expense-details">
        <p><strong>ID:</strong> {expense.id}</p>
        <p><strong>Name:</strong> {expense.name}</p>
        <p><strong>Amount:</strong> ${Number(expense.amount).toFixed(2)}</p>
        <p><strong>Date:</strong> {new Date(expense.date).toLocaleDateString()}</p>
        <p><strong>Description:</strong></p>
        <p className="description-text">{expense.description || 'No description provided.'}</p>
      </div>
      <button onClick={() => navigate('/expense-list')} className="submit-btn">Back to List</button>
    </div>
  );
}

export default ViewExpense;
