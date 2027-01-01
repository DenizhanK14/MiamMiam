import { useEffect, useState } from "react";
import type { Recipe, NewRecipe } from "../models/recipe";
import { createRecipe, getRecipes } from "../services/recipes.service";

export function useRecipes() {
    const [recipes, setRecipes] = useState<Recipe[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        getRecipes().then((data) => setRecipes(data))
        .catch((erreur) => setError(erreur instanceof Error ? erreur.message : "Erreur inconnue"))
        .finally(() => setLoading(false));
    }, []);

    function deleteRecipe(id: number) {
        const recipeToKeep: Recipe[] = recipes.filter((recipe) => recipe.id !== id);
        setRecipes([...recipeToKeep])
    }

    async function addRecipe(newRecipe: NewRecipe) : Promise<number> {
        const recipe = await createRecipe(newRecipe);
        setRecipes([...recipes, recipe]);
        return recipe.id;
    }

    return {recipes, deleteRecipe, addRecipe, error, loading};

}