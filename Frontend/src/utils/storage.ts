import type { IngredientInput, RecipeFormData, StepInput } from "../components/RecipeForm";

const KEY = "miammiam.favorites";
const KEY2 = "miammiam.draft"

const isNumberArray = (value:unknown): value is number[] => Array.isArray(value) && value.every((item) => typeof item === "number");
const isDraft = (value:unknown) : value is RecipeDraft => typeof value === "object" && value !== null && "form" in value && "ingredients" in value && "steps" in value;

export function loadFavorites() : number[] {
    try {
        const stored = localStorage.getItem(KEY);
        const parsed : unknown = stored !== null ? JSON.parse(stored) : [];
        return isNumberArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
};

export function saveFavorites(tabFavoris : number[]) {
    localStorage.setItem(KEY, JSON.stringify(tabFavoris));

};
export interface RecipeDraft {
    form : RecipeFormData;
    ingredients : IngredientInput[];
    steps : StepInput[];
}
export function saveDraft(draft : RecipeDraft) {
    sessionStorage.setItem(KEY2, JSON.stringify(draft));
};

export function loadDraft() : RecipeDraft | null {
    try {
        const stored = sessionStorage.getItem(KEY2);
        const parsed : unknown = stored !== null ? JSON.parse(stored) : null;
        return isDraft(parsed) ? parsed : null; 
    } catch {
        return null;
    }
};

export function clearDraft() : void {
    sessionStorage.removeItem(KEY2);
}