import type { Recipe } from "../models/recipe";
import RecipeDetail from "../components/RecipeDetail";
import { Link, useNavigate, useParams } from "react-router";
import { Button, Typography } from "@mui/material";
import { useEffect } from "react";

interface RecipeDetailPageProps {
    recipes : Recipe[];
    onDelete: (id: number) => void;
}

function RecipeDetailPage ({recipes, onDelete} : RecipeDetailPageProps) {
    const navigate = useNavigate();
    const {id} = useParams();
    const recipeId = Number(id);
    const recipe = recipes.find((recipe) => recipe.id === recipeId);

    useEffect(() => {

        document.title = recipe === undefined ? `MiamMiam` : `${recipe?.title} - MiamMiam`


    }, [recipe?.title]);

    return (
    <>
        {
            recipe === undefined ? 
            <>
            <Typography>Recette introuvable.</Typography><Button component={Link} to={"/"}>Retour au recettes</Button></>
            :
            <>
            <Button onClick={() => navigate(-1)}>Retour</Button>
            <RecipeDetail recipe={recipe}/>
            <Button onClick={() => {onDelete(recipe.id); navigate("/", { replace: true})}}>Supprimer</Button></>
        }
    </>   
    )
}

export default RecipeDetailPage;