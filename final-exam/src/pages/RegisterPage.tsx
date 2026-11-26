import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api, apiError } from "../api";

export default function RegisterPage(){
    const naviagte = useNavigate();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            await api.post<{token: string}>('/api/auth/register', {name, email, password});
            naviagte('/login');
        } catch (error) { setError(apiError(error).message);}
        finally { setLoading(false); }
    };

    return (
        <form onSubmit={handleSubmit} className="mx-auto mt-6 flex max-w-sm flex-col gap-3 rounded border bg-whtie p-6">
            <h1 className="text-xl font-bold">Crear Cuenta</h1>
            <label htmlFor="name">Nombre</label>
            <input
            id="name"
            required
            maxLength={100}
            pattern=".*\S*."
            title="Ingrese su nombre (max. 100 caracteres)"
            value={name}
            onChange={e => setName(e.target.value)}
            className="rounded border p-2"
            />
            <label htmlFor="email">Correo</label>
            <input
            id="email"
            required
            pattern=".*\S*."
            title="Ingrese su correo"
            value={email}
            onChange={e => setEmail(e.target.value)}
            className="rounded border p-2"
            />
            <label htmlFor="email">Contraseña</label>
            <input
            id="password"
            required
            pattern="[ -~]{8, 72}"
            title="Ingrese su contraseña (min. 8 caracteres excluyendo la ñ)"
            value={email}
            onChange={e => setPassword(e.target.value)}
            className="rounded border p-2"
            />
            {error && <p className="text-red-600">{error}</p>}
            <button disabled={loading} className="rounded bg-slate-700 p-2 text-white disabled:bg-slate-300">
            {loading ? 'Registrando...' : 'Registrarme'}
            </button>
            <Link to="/login" className="text-center underline">Ya tengo cuenta</Link>
        </form>
    );
}