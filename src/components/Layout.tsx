import {Link,Outlet,useNavigate,} from 'react-router-dom';

import { authService } from '../services/authService';

export default function Layout() {
  const navigate = useNavigate();

  const handleLogout = () => {
    authService.logout();
    navigate('/login', { replace: true });
  };

  return (
    <>
      <nav className="bg-gray-900 text-white p-4 flex justify-between items-center">
        <Link to="/spaces" className="font-bold">
          Biblioteca Universitaria
        </Link>

        <button className="btn" onClick={handleLogout}>
          Cerrar sesión
        </button>

      </nav>
      <main className="max-w-5xl mx-auto p-5">
        <Outlet />
      </main>
    </>
  );
}