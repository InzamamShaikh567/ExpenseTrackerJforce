
import { Link } from 'react-router-dom';

function Welcome({ user }) {
  return (
    <div className="welcome-container" style={{ textAlign: 'center', marginTop: '2rem' }}>
      <h1>Welcome to Expense Tracker</h1>
      <p>Hello, {user.full_name}!</p>
      <p>Track and manage your expenses effectively. Use the navigation links to add new expenses or view your expense history.</p>
      <div style={{ marginTop: '2rem' }}>
        <Link to="/add-expense" className="submit-btn" style={{ textDecoration: 'none', display: 'inline-block', width: 'auto', margin: '0 1rem' }}>
          Add Expense
        </Link>
        <Link to="/expense-list" className="submit-btn" style={{ textDecoration: 'none', display: 'inline-block', width: 'auto', margin: '0 1rem' }}>
          Expense List
        </Link>
      </div>
    </div>
  );
}

export default Welcome;
