import { FormEvent, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authApi } from '../api/client';
import { LoginResponse } from '../types';

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError('');

    try {
      const { data } = await authApi.post<LoginResponse>('/login', { email, password });
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      navigate('/');
    } catch {
      setError('E-mail ou senha inválidos.');
    }
  }

  return (
    <main className="container">
      <section className="card" style={{ maxWidth: 440, margin: '0 auto' }}>
        <h1>Login</h1>
        <p>Acesse o sistema de reserva de salas.</p>
        {error && <div className="error">{error}</div>}
        <form className="form" onSubmit={handleSubmit}>
          <label>E-mail<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></label>
          <label>Senha<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required /></label>
          <button type="submit">Entrar</button>
        </form>
        <p>Não tem conta? <Link to="/register">Criar conta</Link></p>
      </section>
    </main>
  );
}
