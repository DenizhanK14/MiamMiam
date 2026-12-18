import { Card, CardActions, CardContent, Button, Typography, Rating, Chip, Box, Stack } from "@mui/material";
import type { Recipe } from "../models/recipe";
import { categories } from "../data/categories";
import FavoriteButton from "./FavoriteButton";
import { Link } from "react-router";

interface RecipeCardProps {
  recipe : Recipe;
  onDelete: (id: number) => void;
  favoriteIds : number[];
  onToggleFavorite : (id : number) => void;  
}

const RecipeCard = ({ recipe, onDelete, favoriteIds, onToggleFavorite } : RecipeCardProps) => (
  <Card sx={{ maxWidth: 345, p: 2, mt: 5, bgcolor : "#d3c095", borderRadius: 4, boxShadow: 20, border:2 }}>
    <CardContent>
      <Box sx={{paddingBlockEnd: 1}}>
        <Chip label= {categories.find(categorie => categorie.id === recipe.categoryId)?.name} color="primary" size="small"/>
      </Box>
      <img src={recipe.imageUrl} alt="image rectte" style={{ width: "100%", height: 250}}/>
      <Stack direction="row" sx={{ padding: 2 }} spacing={1}>
        {recipe.tags.map(tag => (
          <Chip key={tag} label={tag} color="primary" size="small"/>
        ))}
      </Stack>
      <h2>{recipe.title}</h2> 
      <p>{recipe.prepTime + recipe.cookTime} min.</p> 
      <Typography variant="body1" color="text.secondary">
        {recipe.description}
      </Typography>
      <Box sx={{ paddingBlockStart: 2 }}>
        <Typography color="text.secondary">
        Difficulté : 
        </Typography>
        <Rating value={recipe.difficulty} max={5} readOnly/>
      </Box>
    </CardContent>
    <CardActions>
      <FavoriteButton isFavorite={favoriteIds.includes(recipe.id)} onToggle={() => onToggleFavorite(recipe.id)}/>
      <Button component={Link} to={`/recipes/${recipe.id}`} size="medium">Voir la recette</Button>
      <Button size="medium">Voir les details</Button>
      <Button size="medium" onClick={() => onDelete(recipe.id)}>Supprimer</Button>
    </CardActions>
  </Card>
)

export default RecipeCard;