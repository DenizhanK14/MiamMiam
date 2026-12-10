import { CardContent, Typography, Stack, Button, Box } from "@mui/material";
import type { Recipe } from "../models/recipe";
import { useState } from "react";

interface RecipeDetailProps {
 recipe : Recipe;
}

const RecipeDetail = ({ recipe } : RecipeDetailProps) => {

  const [servings, setServings] = useState(recipe.servings);
  const ratio = servings/recipe.servings 

  const decrement = () => setServings((prev) => prev - 1);
  const increment = () => setServings((prev) => prev + 1);
  return(
            <CardContent>
            <img src={recipe.imageUrl} alt="image recette" style={{width:"100%",borderRadius:20 }}/>
            <Box sx={{ bgcolor: "#d3c095", borderColor:"#060606",border: 2, borderRadius: 2, alignItems: "center", margin: 2 }}>
                <Typography variant="h5" color="text.secondary">{recipe.description}</Typography>
                <Typography variant="body1" color="text.secondary">Temps de préparation :  {recipe.prepTime} min.</Typography>
                <Typography variant="body1" color="text.secondary">Temps de cuisson : {recipe.cookTime} min.</Typography>
            </Box>
            <Stack direction="row" spacing={1} sx={{bgcolor : "#d3c095", borderColor:"#060606",border: 2, borderRadius: 2, alignItems: "center", margin: 2}} >
            <Button onClick={decrement} disabled={servings <= 1}>-</Button>
            <Typography>{servings} personnes</Typography>
            <Button onClick={increment}>+</Button>
            </Stack>
            <Box sx={{ bgcolor: "#d3c095", borderColor:"#060606",border: 2, borderRadius: 2, alignItems: "center", margin: 2 }}>
                <ul>
                    <Typography variant="h5">Ingredients : </Typography>
                    {recipe.ingredients.map(ingredient => (
                        <li key={ingredient.name}>{Math.round(ingredient.quantity * ratio)} {" "} {ingredient.unit} {ingredient.name}</li>            
                    ))}
                </ul>
                <ol>
                    <Typography variant="h5"> Etapes: </Typography>
                    {recipe.steps.map((step, index) => 
                        <li key={index}>{step}</li>)}
                </ol>
            </Box>    
        </CardContent>

)}
export default RecipeDetail;