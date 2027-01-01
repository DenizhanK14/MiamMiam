
import PageLayout from "./components/PageLayout";
import {createTheme, CssBaseline, ThemeProvider } from "@mui/material";
import { useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router";
import HomePage from "./pages/HomePage";
import AddRecipePage from "./pages/AddRecipePage";
import NotFoundPage from "./pages/NotFoundPage";
import RecipeDetailPage from "./pages/RecipeDetailPage";
import { useFavorites } from "./hooks/useFavorites";
import { useRecipes } from "./hooks/useRecipes";
import { useDebouncedValue } from "./hooks/useDebouncedValue";
import { useCategories } from "./hooks/useCategories";

const theme = createTheme  ({
    palette: {
        primary : { main: "#060304"}
    },
    
});

const App = () => {
  const [recherche, setRecherche] = useState("");
  const [categoryId, setCategoryId] = useState<number | null>(null);
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const { favoriteIds, toggleFavorite } = useFavorites();
  const { deleteRecipe, addRecipe, recipes, loading, error } = useRecipes();
  const {categories} = useCategories();
  const debouncedQuery = useDebouncedValue(recherche, 300);

  const filteredRecipes = recipes.filter((recipe) => (recipe.title.toLowerCase().includes(debouncedQuery.toLowerCase()) || recipe.description.toLowerCase().includes(debouncedQuery.toLowerCase())) && (recipe.categoryId === categoryId || categoryId === null) && (!onlyFavorites || favoriteIds.includes(recipe.id)));

  function resetFilters() {
    setRecherche("");
    setCategoryId(null);
    setOnlyFavorites(false);
  }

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
                isSearching={isSearching}
                loading={loading}
                error={error}
                categories={categories}
                />}/>
              <Route path="recipes/new" element={<AddRecipePage onAdd={addRecipe} categories={categories} />} />
              <Route path="recipes/:id" element={<RecipeDetailPage onDelete={deleteRecipe}/>}/>
              <Route path="*" element={<NotFoundPage/>}/>
            </Route>
        </Routes>
      </BrowserRouter>  
    </ThemeProvider>
  );
};

export default App;