
import PageLayout from "./components/PageLayout";
import { createTheme, CssBaseline, ThemeProvider } from "@mui/material";
import { recipes as initialRecipes } from "./data/recipes";
import { useEffect, useState } from "react";
import type { Recipe, NewRecipe } from "./models/recipe";
import { BrowserRouter, Route, Routes } from "react-router";
import HomePage from "./pages/HomePage";
import AddRecipePage from "./pages/AddRecipePage";
import NotFoundPage from "./pages/NotFoundPage";
import RecipeDetailPage from "./pages/RecipeDetailPage";
import { loadFavorites, saveFavorites } from "./utils/storage";

const theme = createTheme  ({
    palette: {
        primary : { main: "#060304"}
    },
    
});

const App = () => {
  const [recipes, setRecipes] = useState<Recipe[]>(initialRecipes);
  const [recherche, setRecherche] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [categoryId, setCategoryId] = useState<number | null>(null);
  const [favoriteIds, setFavoriteIds] = useState<number[]>(loadFavorites);
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const filteredRecipes = recipes.filter((recipe) => (recipe.title.toLowerCase().includes(debouncedQuery.toLowerCase()) || recipe.description.toLowerCase().includes(debouncedQuery.toLowerCase())) && (recipe.categoryId === categoryId || categoryId === null) && (!onlyFavorites || favoriteIds.includes(recipe.id)));

  useEffect(() => {
    saveFavorites(favoriteIds);
  }, [favoriteIds]);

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

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setDebouncedQuery(recherche);
    }, 300)

    return () => clearTimeout(timeoutId);
  }, [recherche]);

  const isSearching = recherche !== debouncedQuery;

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
                onToggleFavorite={toggleFavorite}
                isSearching={isSearching} />}/>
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