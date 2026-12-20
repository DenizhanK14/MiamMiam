
import PageLayout from "./components/PageLayout";
import { createTheme, CssBaseline, ThemeProvider } from "@mui/material";
import { recipes as initialRecipes } from "./data/recipes";
import { useState } from "react";
import type { Recipe, NewRecipe } from "./models/recipe";
import { BrowserRouter, Route, Routes } from "react-router";
import HomePage from "./pages/HomePage";
import AddRecipePage from "./pages/AddRecipePage";
import NotFoundPage from "./pages/NotFoundPage";
import RecipeDetailPage from "./pages/RecipeDetailPage";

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

  function deleteRecipe(id: number) {
    const recipeToKeep: Recipe[] = recipes.filter((recipe) => recipe.id !== id);
    setRecipes([...recipeToKeep])
  }

  function addRecipe(newRecipe: NewRecipe) : number {
  const recipe: Recipe = { ...newRecipe, id: Date.now(), authorId: 1 };
  setRecipes([...recipes, recipe]);
  return recipe.id;
  } 

  function resetFilters() {
    setRecherche("");
    setCategoryId(null);
    setOnlyFavorites(false);
  }

  function toggleFavorite(id:number) {
    setFavoriteIds( favoriteIds.includes(id) ? 
    favoriteIds.filter((favId) => favId !== id) : [...favoriteIds, id]
    )
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <Routes>
            <Route path="/" element={<PageLayout title="MiamMiam" favoriteCount={favoriteIds.length}/>}>
              <Route index element={<HomePage
                recherche={recherche}
                onRechercheChange={setRecherche}
                categoryId={categoryId}
                onCategoryChange={setCategoryId}
                onlyFavorites={onlyFavorites}
                onToggleOnlyFavorites={() => setOnlyFavorites(!onlyFavorites)}
                filteredRecipes={filteredRecipes}
                onResetFilters={resetFilters}
                favoriteIds={favoriteIds}
                onToggleFavorite={toggleFavorite} />}/>
              <Route path="recipes/new" element={<AddRecipePage onAdd={addRecipe} />} />
              <Route path="recipes/:id" element={<RecipeDetailPage recipes={recipes} onDelete={deleteRecipe}/>}/>
              <Route path="*" element={<NotFoundPage/>}/>
            </Route>
        </Routes>
      </BrowserRouter>  
    </ThemeProvider>
  );
};

export default App;