import { BrowserRouter, Navigate, Outlet, Route, Routes, useNavigate } from 'react-router-dom';
import './App.css'
import LogInPage from './pages/LogInPage';
import RegisterPage from './pages/RegisterPage';
import MaterialPage from './pages/MaterialPage';
import MaterialDetailsPage from './pages/MaterialDetailsPage';

function ProtectedLayout() {
  const navigate = useNavigate();
  if (!localStorage.getItem('token')) return <Navigate to="/login" replace />;

  const logout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <>
      <header className="flex items-center justify-between border-b bg-white px-6 py-3">
        <span className="font-bold"></span>
        <button onClick={logout} className="rounded bg-slate-700 px-3 py-1 text-white">Cerrar Sesion</button>
      </header>
      <main className="mx-auto max-w-4xl p-6">
        <Outlet/>
      </main>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/materials" replace />} />
        <Route path="/login" element={<LogInPage/>} />
        <Route path="/register" element={<RegisterPage/>} />
        <Route element={<ProtectedLayout />}>
          <Route path="/materials" element={<MaterialPage/>} />
          <Route path="/materials/:id" element={<MaterialDetailsPage/>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
