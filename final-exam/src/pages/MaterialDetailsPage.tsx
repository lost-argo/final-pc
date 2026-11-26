import { useEffect, useState, type FormEvent } from "react";
import { useParams } from "react-router-dom";
import { api, apiError, type Material } from "../api";

const NO_COPIES = "El material ya no tiene ejemplares disponibles.";

function ValidateDays(days: string) {
    
}

export default function MaterialDetailsPage(){
    const {id} = useParams();
    const [days, setDays] = useState('1');
    const [resourceName, setResourceName] = useState('');
    const [Material, setMaterial] = useState<Material | null>(null);
    const [error, setError] = useState('')
    const [result, setResult] = useState<{ok: boolean, text: string} | null>(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        api.get<Material>(`/materials/${id}/`).then(r => setMaterial(r.data))
        .catch(error => setError(apiError(error).message));
    }, [id]);

    const handleSubmit = async(e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setResult(null);
    }
}