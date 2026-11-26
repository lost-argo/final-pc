import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api, apiError } from "../api";

export default function LogInPage(){
    const naviagte = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            const {data} = await api.post<{token: string}>('/api/auth/login', {email, password});
            localStorage.setItem('token', data.token);
            naviagte('/materials');
        } catch (error) { setError(apiError(error).message);}
        finally { setLoading(false); }
    };

    return (
        <form onSubmit={handleSubmit} className="mx-auto mt-6 flex max-w-sm flex-col gap-3 rounded border bg-whtie p-6">
            <h1 className="text-xl font-bold">Iniciar Sesion</h1>
            <label htmlFor="email">Correo</label>
            <input
            id="email"
            required
            title="Ingrese su correo"
            value={email}
            onChange={e => setEmail(e.target.value)}
            className="rounded border p-2"
            />
            <label htmlFor="email">Contraseña</label>
            <input
            id="password"
            required
            title="Ingrese su contraseña"
            value={email}
            onChange={e => setPassword(e.target.value)}
            className="rounded border p-2"
            />
            {error && <p className="text-red-600">{error}</p>}
            <button disabled={loading} className="rounded bg-slate-700 p-2 text-white disabled:bg-slate-300">
            {loading ? 'Cargando...' : 'Iniciar Sesion'}
            </button>
            <Link to="/register" className="text-center underline">No tengo cuenta</Link>

        </form>
    );
}