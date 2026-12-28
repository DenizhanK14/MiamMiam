import type { NewRecipe} from "../models/recipe";
import RecipeForm from "../components/RecipeForm";
import { useNavigate } from "react-router";
import { Button } from "@mui/material";
import { useEffect } from "react";

interface AddRecipePageProps {
    onAdd : (recipe : NewRecipe) => number;
}

function AddRecipePage ({onAdd} : AddRecipePageProps) {
    const navigate = useNavigate();
    
    function handleAdd(newRecipe: NewRecipe) {
        const recipeId = onAdd(newRecipe);
        navigate(`/recipes/${recipeId}`);
    }

    useEffect(() => {
        document.title = "MiamMiam";
    }, []);
    

    return (
    <>
        <RecipeForm onAdd={handleAdd}></RecipeForm>
        <Button onClick={() => navigate(-1)}>Annuler</Button>
    </>
    )

}

export default AddRecipePage;