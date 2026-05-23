
import { Link } from 'react-router-dom';

function Navbar({ user, onLogout }) {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/">Expense Tracker</Link>
      </div>
      <div className="navbar-links">
        {!user ? (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        ) : (
          <>
            <Link to="/welcome">Home</Link>
            <Link to="/add-expense">Add Expense</Link>

            <Link to="/expense-list">Expense List</Link>
            {user.isAdmin && (
              <>
                <Link to="/admin/users">Users</Link>
                <Link to="/admin/expenses">All Expenses</Link>
              </>
            )}
            <button onClick={onLogout} className="logout-btn">Logout</button>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
