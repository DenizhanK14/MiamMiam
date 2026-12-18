import type { Recipe } from "../models/recipe";
import RecipeDetail from "../components/RecipeDetail";

interface RecipeDetailPageProps {
    recipes : Recipe[];
}

function RecipeDetailPage ({recipes} : RecipeDetailPageProps) {
    return (
        <RecipeDetail recipe={recipes[0]}></RecipeDetail>
        
    )
}

export default RecipeDetailPage;