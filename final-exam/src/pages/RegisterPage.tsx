import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { api, apiError } from "../api";

export default function RegisterPage(){
    const naviagte = useNavigate();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, usePassword] = useState('');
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
        </form>
    );
}