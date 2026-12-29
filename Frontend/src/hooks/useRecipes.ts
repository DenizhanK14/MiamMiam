import { useState } from "react";
import type { Recipe, NewRecipe } from "../models/recipe";
import { recipes as initialRecipes } from "../data/recipes";

export function useRecipes() {
    const [recipes, setRecipes] = useState<Recipe[]>(initialRecipes);

    function deleteRecipe(id: number) {
        const recipeToKeep: Recipe[] = recipes.filter((recipe) => recipe.id !== id);
        setRecipes([...recipeToKeep])
    }

    function addRecipe(newRecipe: NewRecipe) : number {
      const recipe: Recipe = { ...newRecipe, id: Date.now(), authorId: 1 };
      setRecipes([...recipes, recipe]);
      return recipe.id;
    }

    return {recipes, deleteRecipe, addRecipe};

}