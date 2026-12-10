
import PageLayout from "./components/PageLayout";
import RecipeList from "./components/RecipeList";
import { Button, Chip, createTheme, CssBaseline, Stack, ThemeProvider, Typography } from "@mui/material";
import RecipeDetail from "./components/RecipeDetail";
import { recipes as initialRecipes } from "./data/recipes";
import RecipeForm from "./components/RecipeForm";
import { useState } from "react";
import type { Recipe, NewRecipe } from "./models/recipe";
import SearchBar from "./components/SearchBar";
import CategoryFilter from "./components/CategoryFilter";

const theme = createTheme  ({
    palette: {
        primary : { main: "#060304"}
    },
    
});

const App = () => {
  const [recipes, setRecipes] = useState<Recipe[]>(initialRecipes);
  const [recherche, setRecherche] = useState("");
  const [categoryId, setCategoryId] = useState<number | null>(null);
  const [favoriteIds, setFavoriteIds] = useState<number[]>([]);
  const [onlyFavorites, setOnlyFavorites] = useState(false);

  const filteredRecipes = recipes.filter((recipe) => (recipe.title.toLowerCase().includes(recherche.toLowerCase()) || recipe.description.toLowerCase().includes(recherche.toLowerCase())) && (recipe.categoryId === categoryId || categoryId === null) && (!onlyFavorites || favoriteIds.includes(recipe.id)));
  
  function addRecipe(newRecipe: NewRecipe) {
    const recipe: Recipe = {
      ...newRecipe, id: Date.now(), authorId: 1 
    }
    setRecipes([...recipes, recipe]);
  }

  function deleteRecipe(id: number) {
    const recipeToKeep: Recipe[] = recipes.filter((recipe) => recipe.id !== id);
    setRecipes([...recipeToKeep])
  }

  function resetFilters() {
    setRecherche("");
    setCategoryId(null);
    setOnlyFavorites(false);
  }

  function toggleFavorite(id:number) {
    favoriteIds.includes(id) ? setFavoriteIds(favoriteIds.filter((favId) => favId !== id)) : setFavoriteIds([...favoriteIds, id]);
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
        <PageLayout title="MiamMiam" favoriteCount={favoriteIds.length}>
          <SearchBar value={recherche} onChange={setRecherche}/>
          <CategoryFilter selectedId={categoryId} onSelect={setCategoryId}></CategoryFilter>
          <Stack sx={{paddingTop:2}}>
              <Chip label="Favoris Uniquement" onClick={() => setOnlyFavorites(!onlyFavorites)} color= {onlyFavorites ? "primary" : "default"}/>
          </Stack>
          <RecipeForm onAdd={addRecipe}/>
          {filteredRecipes.length !== 0 ?
            <Typography sx={{fontWeight:"bold"}}>{filteredRecipes.length} recette(s) trouvée </Typography> :
            <>
              <Typography>Aucune recette correspond</Typography>
              <Button onClick={resetFilters}>Reinisaliser les filtres</Button>
            </>
          }
          <RecipeList recipes={filteredRecipes} onDelete={deleteRecipe} onToggleFavorite={toggleFavorite} favoriteIds={favoriteIds} />
          <RecipeDetail recipe={recipes[0]} />
        </PageLayout>
    </ThemeProvider>
  );
};

export default App;