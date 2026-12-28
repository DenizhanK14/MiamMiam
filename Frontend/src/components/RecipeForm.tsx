import { useEffect, useState } from "react";
import { TextField, MenuItem, Rating, Button, Stack, Typography } from "@mui/material";
import { categories } from "../data/categories";
import type { ChangeEvent, SubmitEvent } from "react";
import type { NewRecipe } from "../models/recipe";
import { clearDraft, loadDraft, saveDraft } from "../utils/storage";

export const initialForm : RecipeFormData = {
    title: "",
    description: "",
    imageUrl: "",
    prepTime: "",
    cookTime: "",
    servings: "",
    difficulty: null,
    categoryId: ""
}

export interface RecipeFormData {
    title: string;
    description: string;
    imageUrl: string;
    prepTime: string;
    cookTime: string;
    servings: string;
    difficulty: number | null;
    categoryId: string;
}

export interface IngredientInput {
    key: number;
    name: string;
    quantity: string;
    unit: string;
}

type IngredientField = "name" | "quantity" | "unit";

export interface StepInput {
    key: number;
    text: string;
}

export type StepField = "text";

export interface RecipeFormProps {
    onAdd : (recipe: NewRecipe) => void;

}


const RecipeForm = ({onAdd} : RecipeFormProps) => {
    const [form, setForm] = useState<RecipeFormData>(() => loadDraft()?.form ?? initialForm);
    const [isSubmitted, setSubmitted] = useState(false);
    const [ingredients, setIngredients] = useState<IngredientInput[]>(() => loadDraft()?.ingredients ?? []);
    const [steps, setSteps] = useState<StepInput[]>(() => loadDraft()?.steps ?? []);

    const titleError = form.title.trim().length < 3;
    const prepTimeError = Number(form.prepTime) <= 0;
    const cookTimeError = Number(form.cookTime) < 0;
    const servingsError = Number(form.servings) < 1;
    const categoryError = form.categoryId === "";
    const difficultyError = form.difficulty === null;
    const ingredientError = !ingredients.some((ingredient) => ingredient.name.trim() !== "" && Number(ingredient.quantity) > 0);
    const stepError = !steps.some((step) => step.text.trim() !== "");
    const recipeIsCorrect = !titleError && !prepTimeError && !cookTimeError && !servingsError && !categoryError && !ingredientError && !stepError && !difficultyError;

    useEffect(() => {
        saveDraft({form, steps, ingredients})
    }, [form, ingredients, steps]);



    function handleChange(event: ChangeEvent<HTMLInputElement>) {
        const { name, value } = event.target;
        setForm({ ...form, [name]: value})
    }

    function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        setSubmitted(true);
        if (recipeIsCorrect) {
            const recipe = {
            ...form,
            prepTime: Number(form.prepTime),
            tags: [],
            difficulty: Number(form.difficulty),
            cookTime: Number(form.cookTime),
            servings: Number(form.servings),
            categoryId: Number(form.categoryId),
            steps: steps.map((step) => step.text),
            ingredients: ingredients.map((ingredient) => ({
                name: ingredient.name,
                quantity: Number(ingredient.quantity),
                unit: ingredient.unit
            }))
        };
            onAdd(recipe);
            clearDraft();
            setForm(initialForm);
            setIngredients([]);
            setSteps([]);
            setSubmitted(false);
        }
    }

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
    
    function removeDraft() {
        clearDraft();
        setForm(initialForm);
        setIngredients([]);
        setSteps([]);
        setSubmitted(false);
    };



    
    return (
        <form onSubmit={handleSubmit}>
            <Stack sx={{ padding: 2 }} spacing={1}>
                <TextField label="Titre" name="title" value={form.title} error={isSubmitted && titleError} helperText={isSubmitted && titleError ? "Au moins 3 caractères" : ""} onChange={handleChange} />
                <TextField label="Description" name="description" value={form.description} onChange={handleChange} />
                <TextField label="Image" name="imageUrl" value={form.imageUrl} onChange={handleChange} />
                <TextField label="Temps de préparation" name="prepTime" value={form.prepTime} type="number" error={isSubmitted && prepTimeError} helperText={isSubmitted && prepTimeError ? "Le temps de préparation doit etre superieur à 0" : ""}  onChange={handleChange} />
                <TextField label="Temps de cuisson" name="cookTime" value={form.cookTime} type="number" error={isSubmitted && cookTimeError} helperText={isSubmitted && cookTimeError ? "Le temps de cuisson doit etre superieur ou egal à 0" : ""} onChange={handleChange} />
                <TextField label="Portions" name="servings" value={form.servings} type="number" error={isSubmitted && servingsError} helperText={isSubmitted && servingsError ? "La portions dois etre superieur à 0" : ""} onChange={handleChange} />
                <TextField label="Catégorie" name="categoryId" value={form.categoryId} select error={isSubmitted && categoryError} helperText={isSubmitted && categoryError ? "choisissez une catégorie" : ""} onChange={handleChange}>
                    {categories.map((category) => (
                        <MenuItem key={category.id} value={String(category.id)}>
                            {category.name}
                        </MenuItem>
                 ))}
                 
                </TextField>
                <Rating value={form.difficulty} max={5} onChange={(_, newValue) => setForm({ ...form, difficulty: newValue })}/>
                {isSubmitted && difficultyError && (
                <Typography color="error">Veuillez mettre une difficulté</Typography>
                )}
                {ingredients.map((ingredient) => (
                    <Stack key={ingredient.key} direction="row" spacing={1}>
                        <TextField label="Ingrédient" value={ingredient.name} onChange={(e) => updateIngredient(ingredient.key, "name", e.target.value)}></TextField>
                        <TextField label="quantité" type="number" value={ingredient.quantity} onChange={(e) =>  updateIngredient(ingredient.key, "quantity", e.target.value)}></TextField>
                        <TextField label="unité" value={ingredient.unit} onChange={(e) => updateIngredient(ingredient.key, "unit", e.target.value)}></TextField>
                        <Button type="button" variant="contained" color="primary" onClick={() => removeIngredient(ingredient.key)}>Retirer</Button>
                    </Stack>
                ))} 
                <Button type="button" variant="contained" color="primary" onClick={addIngredient}>Ajouter un ingredient</Button>
                {ingredientError && isSubmitted && (
                    <Typography color="error">
                        Ajouter au moins un ingrédient valide
                    </Typography>
                )}
                {steps.map((step) => (
                    <Stack key={step.key} direction="row" spacing={1}>
                        <TextField label="Etape" value={step.text} multiline onChange={(e) => updateStep(step.key, "text", e.target.value)}></TextField>
                        <Button type="button" variant="contained" color="primary" onClick={() => removeStep(step.key)}>Retirer</Button>
                    </Stack>    
                ))}
                <Button type="button" variant="contained" color="primary" onClick={addStep}>Ajouter une étape</Button>
                {stepError && isSubmitted && (
                    <Typography color="error">
                        Ajouter au moins une étape valide
                    </Typography>
                )}
                <Button type="submit" variant="contained" color="primary">Soumettre</Button>
                <Button type="button" variant="contained" color="primary" onClick={removeDraft}>Effacer le brouillon</Button>
                </Stack> 
        </form>
    );
};

export default RecipeForm;