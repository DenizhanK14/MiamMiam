import type { Recipe } from "../models/recipe";
import RecipeDetail from "../components/RecipeDetail";
import { Link, useNavigate, useParams } from "react-router";
import { Button, CircularProgress, Stack, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import { getRecipe } from "../services/recipes.service";

interface RecipeDetailPageProps {
    onDelete: (id: number) => void;
}

function RecipeDetailPage ({onDelete} : RecipeDetailPageProps) {
    const navigate = useNavigate();
    const {id} = useParams();
    const recipeId = Number(id);
    const [recipe, setRecipe] = useState<Recipe | null>(null);
    const [error, setError] =  useState<string | null>(null);
    const [loading, setLoading] = useState(true);
    const cookTime = recipe?.cookTime ?? 0;
    const [seconde, setSeconde] = useState(cookTime*60);
    const [isRunning, setIsRunning] = useState(false);

    useEffect(() => {

        document.title = recipe === null ? `MiamMiam` : `${recipe?.title} - MiamMiam`

    }, [recipe?.title]);

    useEffect(() => {
        getRecipe(recipeId).then((recipe) => {setRecipe(recipe) ; setSeconde(recipe.cookTime * 60)})
        .catch((erreur) => setError(erreur instanceof Error ? erreur.message : "Erreur incconue"))
        .finally(() => setLoading(false));
    }, [recipeId]);

    
    useEffect(() => {
        if(!isRunning) {
            return;
        }

        const intervallId = setInterval(() => {
            setSeconde((prev) => prev - 1);
        }, 1000)

        return () => clearInterval(intervallId);
    }, [isRunning]);

    useEffect(() => {
        if (seconde <= 0) {
            setIsRunning(false);
        }

    }, [seconde]);

    if(loading) {
        return <CircularProgress />
    }

    if (error || recipe === null) {
        return <><Typography>Recette introuvable.</Typography><Button component={Link} to={"/"}>Retour au recettes</Button></>
    }

    return (
    <>
        {
            <>
            <Button onClick={() => navigate(-1)}>Retour</Button>
            <Stack direction="row" spacing={1}>
                {!isRunning ? 
                <><Button variant="contained" onClick={() => setIsRunning(true)}>Démarrer Chrono</Button></> : 
                <><Button variant="contained" onClick={() => setIsRunning(false)}>Arreter Chrono</Button></>
                }
                <Typography variant="h6">{seconde} secondes</Typography>
                <Button variant="outlined" onClick={() => { setSeconde(cookTime*60);setIsRunning(false)}}>Réinitialiser</Button>
            </Stack>
            <RecipeDetail recipe={recipe}/>
            <Button onClick={() => {onDelete(recipe.id); navigate("/", { replace: true})}}>Supprimer</Button></>
        }
    </>   
    )
}

export default RecipeDetailPage;