import { Link } from "react-router-dom";
import type { Material } from "../api";

interface Props {
    material: Material;
    linktoDetail?: boolean;
}

export default function MaterialCard({material, linktoDetail = false}: Props){
    const content = (
        <>
            <h1 className="text-lg font-bold">{material.title}</h1>
            <p>Autor: {material.author}</p>
            <p>Categoria: {material.category}</p>
            <p>Copias Disponibles: {material.availableCopies}</p>
            <p>Descripcion: {material.description}</p>
        </>
    );
    const className='flex flex-col gap-1 rounded-border bg-white p-4';
    return linktoDetail ? (
        <Link to={`/materials/${material.id}`} className={`${className}`} hoover border-slate-500>{content}</Link>)
        : (<div className={className}>{content}</div>);
}