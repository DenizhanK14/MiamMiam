import { Button, Chip, Stack, Typography } from "@mui/material";
import type { Recipe } from "../models/recipe";
import SearchBar from "../components/SearchBar";
import CategoryFilter from "../components/CategoryFilter";
import RecipeList from "../components/RecipeList";
import { useEffect } from "react";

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
}

function HomePage({
  recherche, onRechercheChange, categoryId, onCategoryChange,
  onlyFavorites, onToggleOnlyFavorites, filteredRecipes,
  onResetFilters, favoriteIds, onToggleFavorite, isSearching
}: HomePageProps) {

  useEffect(() => {
    document.title = "MiamMiam";
  }, []);

  return (
    <>
      <SearchBar value={recherche} onChange={onRechercheChange} isSearching={isSearching}/>
      <CategoryFilter selectedId={categoryId} onSelect={onCategoryChange} />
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
      />
    </>
  );
}

export default HomePage;