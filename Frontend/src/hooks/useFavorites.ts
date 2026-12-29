import { useEffect, useState } from "react";
import { loadFavorites, saveFavorites } from "../utils/storage";

export function useFavorites() {
    const [favoriteIds, setFavoriteIds] = useState<number[]>(loadFavorites);

    useEffect(() => {
        saveFavorites(favoriteIds);
      }, [favoriteIds]);

    function toggleFavorite(id:number) {
        setFavoriteIds( favoriteIds.includes(id) ? 
        favoriteIds.filter((favId) => favId !== id) : [...favoriteIds, id]
    )
  }

  function isFavorite(id: number) {
    return favoriteIds.includes(id); 
  }

  return { favoriteIds, toggleFavorite, isFavorite };
}
