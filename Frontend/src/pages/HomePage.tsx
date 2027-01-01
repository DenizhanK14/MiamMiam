import { Alert, Button, Chip, CircularProgress, Stack, Typography } from "@mui/material";
import type { Recipe } from "../models/recipe";
import SearchBar from "../components/SearchBar";
import CategoryFilter from "../components/CategoryFilter";
import RecipeList from "../components/RecipeList";
import { useEffect } from "react";
import type { Category } from "../models/category";

interface HomePageProps {
  recherche: string;
  onRechercheChange: (value: string) => void;
  categoryId: number | null;
  onCategoryChange: (categoryId: number | null) => void;
  onlyFavorites: boolean;
  onToggleOnlyFavorites: () => void;
  filteredRecipes: Recipe[];
  onResetFilters: () => void;
  favoriteIds: number[];
  onToggleFavorite: (id: number) => void;
  isSearching: boolean;
  loading: boolean;
  error: string | null;
  categories : Category[];
}

function HomePage({
  recherche, onRechercheChange, categoryId, onCategoryChange,
  onlyFavorites, onToggleOnlyFavorites, filteredRecipes,
  onResetFilters, favoriteIds, onToggleFavorite, isSearching, loading, error, categories
}: HomePageProps) {

  useEffect(() => {
    document.title = "MiamMiam";
  }, []);

  if (loading) {
    return <CircularProgress />
  }

  if(error) {
    return <Alert severity="error">Impossible de charger les recettes : {error}</Alert>;
  }

  return (
    <>
      <SearchBar value={recherche} onChange={onRechercheChange} isSearching={isSearching}/>
      <CategoryFilter selectedId={categoryId} onSelect={onCategoryChange} categories={categories} />
      <Stack sx={{ paddingTop: 2 }}>
        <Chip
          label="Favoris uniquement"
          onClick={onToggleOnlyFavorites}
          color={onlyFavorites ? "primary" : "default"}
        />
      </Stack>
      {filteredRecipes.length !== 0 ? (
        <Typography sx={{ fontWeight: "bold" }}>
          {filteredRecipes.length} recette(s) trouvée(s)
        </Typography>
      ) : (
        <>
          <Typography>Aucune recette ne correspond</Typography>
          <Button onClick={onResetFilters}>Réinitialiser les filtres</Button>
        </>
      )}
      <RecipeList
        recipes={filteredRecipes}
        favoriteIds={favoriteIds}
        onToggleFavorite={onToggleFavorite}
        categories={categories}
      />
    </>
  );
}

export default HomePage;