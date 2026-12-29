import { useEffect, useState } from "react";
import { type RecipeFormData, initialForm, type IngredientInput, type StepInput, type StepField, type IngredientField } from "../components/RecipeForm";
import { clearDraft, loadDraft, saveDraft } from "../utils/storage";

export function useRecipeDraft() {
    const [form, setForm] = useState<RecipeFormData>(() => loadDraft()?.form ?? initialForm);
    const [ingredients, setIngredients] = useState<IngredientInput[]>(() => loadDraft()?.ingredients ?? []);
    const [steps, setSteps] = useState<StepInput[]>(() => loadDraft()?.steps ?? []);

    useEffect(() => {
        saveDraft({form, steps, ingredients})
    }, [form, ingredients, steps]);

    function removeDraft() {
        clearDraft();
        setForm(initialForm);
        setIngredients([]);
        setSteps([]);
    };

    const addIngredient = () =>
        setIngredients([...ingredients, { key: Date.now(), name: "", quantity: "", unit: "g" }]);

    const removeIngredient = (key: number) =>
        setIngredients(ingredients.filter((ingredient) => ingredient.key !== key));

    const updateIngredient = (key: number, field: IngredientField, value: string) =>
        setIngredients(
            ingredients.map((ingredient) =>
                ingredient.key === key ? { ...ingredient, [field]: value } : ingredient
        )
    );
    
    const addStep = () =>
        setSteps([...steps, {key: Date.now(), text: ""}]);

    const removeStep = (key: number) =>
        setSteps(steps.filter((step) => step.key !== key));

    const updateStep = (key: number, field: StepField, value: string) =>
        setSteps(
            steps.map((step) => step.key === key ? { ...step, [field]: value} : step)
        );

    return {form, ingredients, steps, removeDraft, addIngredient, removeIngredient, updateIngredient, addStep, removeStep, updateStep, setForm}
}