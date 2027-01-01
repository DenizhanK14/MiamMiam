import type { NewRecipe, Recipe } from "../models/recipe";

const API_URL = "http://localhost:3001";

export async function getRecipes() : Promise<Recipe[]> {
    const response = await fetch(`${API_URL}/recipes`);
    if (!response.ok) {
        throw new Error(`Erreur HTTP ${response.status}`);
    }
    const recipes = await response.json();
    return recipes as Recipe[];
}

export async function getRecipe(id: number) : Promise<Recipe> {
    const response = await fetch(`${API_URL}/recipes/${id}`);
    if (!response.ok) {
        throw new Error(`Erreur HTTP ${response.status}`);
    }
    const recipe = await response.json();
    return recipe as Recipe;
}

export async function createRecipe(newRecipe : NewRecipe) : Promise<Recipe> {
    const response = await fetch(`${API_URL}/recipes`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newRecipe),
    });
    if (!response.ok) {
        throw new Error(`Erreur HTTP ${response.status}`);
    }
    const recipe = await response.json();
    return recipe as Recipe;
}