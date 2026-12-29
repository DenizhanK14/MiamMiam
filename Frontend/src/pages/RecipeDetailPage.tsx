import type { Recipe } from "../models/recipe";
import RecipeDetail from "../components/RecipeDetail";
import { Link, useNavigate, useParams } from "react-router";
import { Button, Stack, Typography } from "@mui/material";
import { useEffect, useState } from "react";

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
    const cookTime = recipe?.cookTime ?? 0;
    const [seconde, setSeconde] = useState(cookTime*60);
    const [isRunning, setIsRunning] = useState(false);
    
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

    return (
    <>
        {
            recipe === undefined ? 
            <>
            <Typography>Recette introuvable.</Typography><Button component={Link} to={"/"}>Retour au recettes</Button></>
            :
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