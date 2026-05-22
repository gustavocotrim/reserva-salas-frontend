import { FormEvent, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authApi } from '../api/client';

export default function Register() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError('');
    setMessage('');

    try {
      await authApi.post('/register', { email, password });
      setMessage('Cadastro criado com sucesso. Redirecionando para o login...');
      setTimeout(() => navigate('/login'), 900);
    } catch {
      setError('Não foi possível criar a conta. Verifique se o e-mail já existe.');
    }
  }

  return (
    <main className="container">
      <section className="card" style={{ maxWidth: 440, margin: '0 auto' }}>
        <h1>Criar conta</h1>
        {message && <div className="success">{message}</div>}
        {error && <div className="error">{error}</div>}
        <form className="form" onSubmit={handleSubmit}>
          <label>E-mail<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></label>
          <label>Senha<input type="password" minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} required /></label>
          <button type="submit">Cadastrar</button>
        </form>
        <p>Já tem conta? <Link to="/login">Entrar</Link></p>
      </section>
    </main>
  );
}
