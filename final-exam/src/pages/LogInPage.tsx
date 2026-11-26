import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { api, apiError } from "../api";

export default function LogInPage(){
    const naviagte = useNavigate();
    const [email, setEmail] = useState('');
    const [password, usePassword] = useState('');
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
        </form>
    );
}