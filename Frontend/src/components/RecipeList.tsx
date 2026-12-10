import RecipeCard from "./RecipeCard";
import { Container, Grid } from "@mui/material";
import type { Recipe } from "../models/recipe";

interface RecipeListProps {
  recipes: Recipe[];
  onDelete: (id: number) => void;
  favoriteIds : number[];
  onToggleFavorite : (id : number) => void;
}

const RecipeList = ({recipes, onDelete, favoriteIds, onToggleFavorite} : RecipeListProps) => (
  <Container maxWidth="lg">
    <Grid container spacing={2}>
      {recipes.map((recipe) => (
        <Grid key={recipe.id} size={{ xs: 12, sm: 6, md: 4 }}>
          <RecipeCard recipe={recipe} onDelete={onDelete} favoriteIds={favoriteIds} onToggleFavorite={onToggleFavorite}/>
        </Grid>
      ))}
    </Grid>
  </Container>
);

export default RecipeList;