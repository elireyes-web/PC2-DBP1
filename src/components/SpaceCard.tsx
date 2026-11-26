import { Link } from 'react-router-dom';
import type { Space } from '../types';

interface Props {
  space: Space;
}

export default function SpaceCard({ space }: Props) {
  return (
    <article className="panel space-y-2">

      <h2 className="text-xl font-bold">
        {space.title}
      </h2>

      <p>Author: {space.author}</p>

      <p>Categroria: {space.category}</p>

      <p className={
        space.availableCopies > 0
          ? 'text-green-600'
          : 'text-red-600'
      }>
        Copias disponibles: {space.availableCopies}
      </p>
      <p>Descripcion: {space.description}</p>

      <Link className="btn inline-block" to={`/materials/${space.id}`}
      >
        Ver detalle
      </Link>

    </article>
  );
}