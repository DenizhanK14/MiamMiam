import RecipeCard from "./RecipeCard";
import { Container, Grid } from "@mui/material";
import type { Recipe } from "../models/recipe";
import type { Category } from "../models/category";

interface RecipeListProps {
  recipes: Recipe[];
  favoriteIds : number[];
  onToggleFavorite : (id : number) => void;
  categories : Category[];
}

const RecipeList = ({recipes, favoriteIds, onToggleFavorite, categories} : RecipeListProps) => (
  <Container maxWidth="lg">
    <Grid container spacing={2}>
      {recipes.map((recipe) => (
        <Grid key={recipe.id} size={{ xs: 12, sm: 6, md: 4 }}>
          <RecipeCard recipe={recipe} favoriteIds={favoriteIds} onToggleFavorite={onToggleFavorite} categories={categories}/>
        </Grid>
      ))}
    </Grid>
  </Container>
);

export default RecipeList;