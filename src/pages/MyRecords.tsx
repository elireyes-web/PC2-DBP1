import { useState, useEffect } from 'react';
import { recordService } from '../services/recordService';
import { getError } from '../api/client';
import type { MyRecord } from '../types';

export default function MyRecords() {

  const [records, setRecords] = useState<MyRecord[]>([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [finishing, setFinishing] =
    useState<number | null>(null);
      const loadRecords = async () => {
    setLoading(true);
    setError('');

    try {
      const data = await recordService.getMine();

      setRecords(data);

    } catch (error) {
      setError(getError(error));

    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRecords();
  }, []);
    const handleFinish = async (id: number) => {

    if (finishing !== null) return;

    if (!window.confirm('¿Deseas finalizar el registro?')) {
      return;
    }

    setError('');
    setSuccess('');
    setFinishing(id);

    try {

      await recordService.finish(id);
      if (!window.confirm('¿Deseas realizar esta reserva?')) {
        return;
    }
      setSuccess('Registro finalizado correctamente');

      await loadRecords();

    } catch (error) {

      setError(getError(error));

    } finally {

      setFinishing(null);

    }
  };
    if (loading) {
    return <p>Cargando registros...</p>;
  }

  return (
    <section className="space-y-4">

      <h1 className="text-3xl font-bold">
        Mis registros
      </h1>

      {error && (
        <div>
          <p className="error">{error}</p>

          <button
            className="btn"
            onClick={loadRecords}
            disabled={finishing !== null}
          >
            Reintentar
          </button>
        </div>
      )}

      {success && (
        <p className="text-green-600">{success}</p>
      )}

      {!error && records.length === 0 && (
        <p>No tienes Copias.</p>
      )}
    </section>
  );
}