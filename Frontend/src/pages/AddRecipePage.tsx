import type { NewRecipe} from "../models/recipe";
import RecipeForm from "../components/RecipeForm";

interface AddRecipePageProps {
    onAdd : (recipe : NewRecipe) => void;
}


function AddRecipePage ({onAdd} : AddRecipePageProps) {      
    return (
        <RecipeForm onAdd={onAdd}></RecipeForm>
        
    )

}

export default AddRecipePage;