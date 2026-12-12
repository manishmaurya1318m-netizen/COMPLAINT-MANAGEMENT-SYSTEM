import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import Login from './Login';
import Dashboard from './Dashboard';
import './style.css';

function App() {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('user')));

  function login({ token, user }) {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
    setUser(user);
  }
  function logout() {
    localStorage.clear();
    setUser(null);
  }

  return (
    <>
      <header>
        <b>Complaint Management System</b>
        {user && <span>{user.name} ({user.role}) <button onClick={logout}>Logout</button></span>}
      </header>
      <main>{user ? <Dashboard user={user} logout={logout} /> : <Login onLogin={login} />}</main>
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
