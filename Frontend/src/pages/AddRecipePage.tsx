import type { NewRecipe} from "../models/recipe";
import RecipeForm from "../components/RecipeForm";
import { useNavigate } from "react-router";
import { Button } from "@mui/material";
import { useEffect } from "react";
import type { Category } from "../models/category";

interface AddRecipePageProps {
    onAdd : (recipe : NewRecipe) => Promise<number>;
    categories : Category[];
}

function AddRecipePage ({onAdd, categories} : AddRecipePageProps) {
    const navigate = useNavigate();
    
    async function handleAdd(newRecipe: NewRecipe) {
        const recipeId = await onAdd(newRecipe);
        navigate(`/recipes/${recipeId}`);
    }

    useEffect(() => {
        document.title = "MiamMiam";
    }, []);
    

    return (
    <>
        <RecipeForm onAdd={handleAdd} categories={categories}></RecipeForm>
        <Button onClick={() => navigate(-1)}>Annuler</Button>
    </>
    )

}

export default AddRecipePage;