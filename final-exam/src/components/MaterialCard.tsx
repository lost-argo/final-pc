import { Link } from "react-router-dom";
import type { Materials } from "../api";

interface Props {
    material: Materials;
    linktoDetail?: boolean;
}

export default function MaterialCard({material, linktoDetail = false}: Props){
    const content = (
        <Link to={`/materials/${material.id}`}"></Link>
    );
}