import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authService } from '../services/authService';
import { getError } from '../api/client';

export default function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim() || name.length >= 100) {
      setError('Nombre inválido');
      return;
    }

    if (!/^[\x20-\x7E]{8,72}$/.test(password)) {
      setError('Contraseña de 8 a 72 caracteres');
      return;
    }

    try {
      setLoading(true);
      await authService.register({
        name: name.trim(),
        email,
        password,
      });
    
      navigate('/login');

    } catch (error) {
      setError(getError(error));
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="max-w-md mx-auto mt-16 panel">
      <h1 className="text-2xl font-bold mb-4">
        Registro</h1>

      <form onSubmit={handleSubmit}
            className="space-y-4">

        <label className="block">
          Nombre
          <input
            className="input"
            value={name}
            onChange={e => setName(e.target.value)}
            required
            maxLength={100}
          />
        </label>

        <label className="block">
          Correo
          <input
            className="input"
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
            maxLength={254}
          />
        </label>

        <label className="block">
          Contraseña
          <input
            className="input"
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            minLength={8}
            maxLength={72}
            required
          />
        </label>
        {error && <p className="error">{error}</p>}
        <button className="btn w-full"
                disabled={loading}>
          {loading ? 'Registrando...' : 'Registrarse'}
        </button>

      </form>

      <Link to="/login"
            className="block mt-4 text-blue-600">
        Ya tengo una cuenta
      </Link>

    </main>
  );
}