import { useEffect, useState } from "react";
import { getCategories } from "../services/categories.service";
import type { Category } from "../models/category";

export function useCategories() {
    const [categories, setCategories] = useState<Category[]>([]);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);


    useEffect(() => {
        getCategories().then((data) => setCategories(data))
        .catch((erreur) => setError(erreur instanceof Error ? erreur.message : "Erreur inconnue"))
        .finally(() => setLoading(false));
    }, []);

    return {categories, error, loading};

}
