import type { NewRecipe} from "../models/recipe";
import RecipeForm from "../components/RecipeForm";
import { useNavigate } from "react-router";
import { Button } from "@mui/material";

interface AddRecipePageProps {
    onAdd : (recipe : NewRecipe) => number;
}

function AddRecipePage ({onAdd} : AddRecipePageProps) {
    const navigate = useNavigate();
    
    function handleAdd(newRecipe: NewRecipe) {
        const recipeId = onAdd(newRecipe);
        navigate(`/recipes/${recipeId}`);
    }

    return (
    <>
        <RecipeForm onAdd={handleAdd}></RecipeForm>
        <Button onClick={() => navigate(-1)}>Annuler</Button>
    </>
    )

}

export default AddRecipePage;