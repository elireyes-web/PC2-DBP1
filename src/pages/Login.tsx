import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authService } from '../services/authService';
import { getError } from '../api/client';

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    try {
      setLoading(true);
      const response = await authService.login({
        email,
        password,
      });

      localStorage.setItem('token', response.token);

      navigate('/materials', { replace: true });

    } catch (error) {
      setError(getError(error));
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="max-w-md mx-auto mt-16 panel">

      <h1 className="text-2xl font-bold mb-4">
        Iniciar sesión
      </h1>

      <form onSubmit={handleSubmit}
            className="space-y-4">

        <label className="block">
          Correo
          <input
            className="input"
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />
        </label>

        <label className="block">
          Contraseña
          <input
            className="input"
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
          />
        </label>

        {error && <p className="error">{error}</p>}

        <button className="btn w-full"
                disabled={loading}>
          {loading ? 'Ingresando...' : 'Ingresar'}
        </button>

      </form>

      <Link to="/register"
            className="block mt-4 text-blue-600">
        Crear cuenta
      </Link>

    </main>
  );
}