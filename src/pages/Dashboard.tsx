import { useEffect, useState } from 'react';

import { spaceService } from '../services/spaceService';
import { getError } from '../api/client';

import type { Space, PageResponse } from '../types';

import SpaceCard from '../components/SpaceCard';
import Pagination from '../components/Pagination';
export default function Dashboard() {

  const [page, setPage] = useState(1);

  const [data, setData] =
    useState<PageResponse<Space> | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    const loadSpaces = async () => {
      setLoading(true);
      setError('');
      try {
        const response = await spaceService.getAll(
          page, 5
        );

        if (active) setData(response);

      } catch (error) {
        if (active) {
          setError(getError(error));
          setData(null);
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    loadSpaces();

    return () => {
      active = false;
    };

  }, [page]);
  return (
    <section>
      <h1 className="text-3xl font-bold mb-5">
        Biblioteca Activa
      </h1>
      {loading && <p>Cargando catalogo...</p>}

      {error && <p className="error">{error}</p>}

      {!loading && !error && data && (
        <>
          {data.items.length === 0 ? (
            <p>No hay copias disponibles.</p>
          ) : (
            <div className="grid grid-cols-2 gap-4">
              {data.items.map(space => (
                <SpaceCard
                  key={space.id}
                  space={space}
                />
              ))}
            </div>
          )}

          <Pagination page={data.page}
            totalPages={data.totalPages}
            disabled={data.items.length === 0}
            onPageChange={setPage}
          />
        </>
      )}
    </section>
  );
}