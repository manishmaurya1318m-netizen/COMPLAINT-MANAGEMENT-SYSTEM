import { useState } from 'react';
import { api } from './api';

export default function Login({ onLogin }) {
  const [isNew, setIsNew] = useState(false);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false); // password dikhana hai ya nahi

  async function submit(e) {
    e.preventDefault();
    const body = Object.fromEntries(new FormData(e.target));
    try {
      onLogin(await api(isNew ? '/register' : '/login', 'POST', body));
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <form className="card small" onSubmit={submit}>
      <h2>{isNew ? 'Student Signup' : 'Login'}</h2>
      {isNew && <input name="name" placeholder="Name" required />}
      <input name="email" type="email" placeholder="Email" required />
      <div className="password-box">
        <input name="password" type={showPassword ? 'text' : 'password'} placeholder="Password" minLength={isNew ? 8 : undefined} required />
        <button type="button" className="eye" aria-label={showPassword ? 'Password chhupayein' : 'Password dikhayein'} onClick={() => setShowPassword(!showPassword)}>
          {showPassword ? 'Hide' : 'Show'}
        </button>
      </div>
      {error && <p className="error">{error}</p>}
      <button>{isNew ? 'Signup' : 'Login'}</button>
      <button type="button" className="link" onClick={() => { setIsNew(!isNew); setError(''); }}>
        {isNew ? 'Account hai? Login karein' : 'Naya account banayein'}
      </button>
    </form>
  );
}