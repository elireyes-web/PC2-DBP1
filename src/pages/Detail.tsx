import { useState, useEffect, useCallback } from 'react';
import type { FormEvent } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

import { spaceService } from '../services/spaceService';
import { getError } from '../api/client';

import type { SpaceDetail, ApiError } from '../types';

export default function Detail() {

  const { id } = useParams();

  const [space, setSpace] =
    useState<SpaceDetail | null>(null);

  const [slotId, setSlotId] = useState('');
  const [attendees, setAttendees] = useState('');

  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);

  const [loadError, setLoadError] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [slotError, setSlotError] = useState('');
  const [attendeesError, setAttendeesError] = useState('');

  const loadDetail = useCallback(async () => {
    setLoading(true);
    setLoadError('');

    try {
      const data = await spaceService.getById(Number(id));

      setSpace(data);

    } catch (error) {
      setLoadError(getError(error));
      setSpace(null);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadDetail();
  }, [loadDetail]);
    const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    setError('');
    setSuccess('');
    setSlotError('');
    setAttendeesError('');

    if (!space) return;

    const quantity = Number(attendees);

    let valid = true;

    const selectedSlot = space.slots.find(
      slot => slot.id === Number(slotId)
    );

    if (!slotId || !selectedSlot?.available) {
      setSlotError('Selecciona un dia disponible');
      valid = false;
    }

    if (
      attendees.trim() === '' ||
      !Number.isInteger(quantity) ||
      quantity < 1 ||
      quantity > 7
    ) {
      setAttendeesError(
        `Ingresa un entero entre 1 y 7`
      );

      valid = false;
    }

    if (!valid) return;

    try {
      setSending(true);

      await spaceService.reserve(Number(id), {
        slotId: Number(slotId),
        attendees: quantity,
      });

      setSuccess('Prestamo realizado correctamente');

      setSlotId('');
      setAttendees('');

      await loadDetail();

    } catch (error) {

      if (
        axios.isAxiosError<ApiError>(error) &&
        error.response?.status === 409 &&
        error.response.data?.code === 'SLOT_TAKEN'
      ) {
        setError('La copia ya no está disponible.');

        setSlotId('');

        await loadDetail();

      } else {
        setError(getError(error));
      }

    } finally {
      setSending(false);
    }
  };
    if (loading) {
    return <p>Cargando detalle...</p>;
  }

  if (loadError) {
    return (
      <div>
        <p className="error">{loadError}</p>

        <button className="btn mt-3"
                onClick={loadDetail}>
          Reintentar
        </button>
      </div>
    );
  }

  if (!space) {
    return <p>Copia no encontrada</p>;
  }

  const availableSlots = space.slots.filter(
    slot => slot.available
  );

  return (
    <section className="space-y-5">

      <Link to="/spaces" className="text-blue-600">
        Volver al dashboard
      </Link>
      <div className="panel">

        <h1 className="text-3xl font-bold">
          {space.title}
        </h1>

        <p>Autor: {space.author}</p>
        <p>Categoria: {space.category}</p>
        <p>Copias disponibles: {space.availableCopies}</p>
        <p>Descripcion: {space.description}</p>

      </div>

      <div className="panel">

        <h2 className="text-xl font-bold mb-3">
          Turnos
        </h2>

        {space.slots.map(slot => (
          <div key={slot.id}
               className="flex justify-between
                          border-b py-2">

            <span>
              Dias #{slot.id} - {slot.startsAt}
            </span>

            <span className={
              slot.available
                ? 'text-green-600'
                : 'text-red-600'
            }>
              {slot.available
                ? 'Disponible'
                : 'Ocupado'}
            </span>

          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit}
            noValidate
            className="panel space-y-4">

        <h2 className="text-xl font-bold">
          Realizar prestamo
        </h2>

        <label className="block">
          Seleccionar cantidad de dias

          <select
            className="input"
            value={slotId}
            onChange={e => setSlotId(e.target.value)}
            disabled={availableSlots.length === 0 || sending}
          >
            <option value="">Seleccione</option>

            {availableSlots.map(slot => (
              <option key={slot.id} value={slot.id}>
                Dias #{slot.id} - {slot.startsAt}
              </option>
            ))}

          </select>
        </label>

        {slotError && (
          <p className="error">{slotError}</p>
        )}
        <label className="block">
          Dias de prestamo

          <input
            className="input"
            type="number"
            min={1}
            max={space.availableCopies}
            step={1}
            value={attendees}
            onChange={e => setAttendees(e.target.value)}
            disabled={sending || availableSlots.length === 0}
          />
        </label>
        {attendeesError && (
          <p className="error">{attendeesError}</p>
        )}

        {availableSlots.length === 0 && (
          <p className="error">
            No quedan copias disponibles.
          </p>
        )}
        {error && <p className="error">{error}</p>}

        {success && (
          <p className="text-green-600">{success}</p>
        )}

        <button
          className="btn"
          disabled={
            sending || availableSlots.length === 0
          }
        >
          {sending ? 'Reservando...' : 'Reservar'}
        </button>
      </form>
    </section>
  );
}