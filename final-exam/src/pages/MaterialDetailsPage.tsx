import { useEffect, useState, type FormEvent } from "react";
import { useParams } from "react-router-dom";
import { api, apiError, type Material, type Status } from "../api";

const NO_COPIES = "El material ya no tiene ejemplares disponibles.";

function calculateDays(days: string) {
    const timeframe = Number(days);
    if (days.trim() === '') return 'Ingrese el numero de dias';
    if (!Number.isInteger(timeframe) || timeframe < 1 || timeframe > 3) return "Los dias debe ser un enetro o dentro del rango permitido";
    return '';
}

export default function MaterialDetailsPage(){
    const {id} = useParams();
    const [days, setDays] = useState('1');
    const [Material, setMaterial] = useState<Material | null>(null);
    const [error, setError] = useState('')
    const [result, setResult] = useState<{ok: boolean, text: string} | null>(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        api.get<Material>(`api/materials/${id}/`).then(r => setMaterial(r.data))
        .catch(error => setError(apiError(error).message));
    }, [id]);

    const handleSubmit = async(e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setResult(null);

        const validation = calculateDays(days);
        setError(validation);
        if (validation) return;
        setLoading(true);
        try {
            const {data} = await api.post<{resourceName: string; days: number; status: Status}>(
                `/api/materials/${id}/loans`,
                {days: Number(days)},
            );
        }
    }
}