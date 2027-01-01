import type { Category } from "../models/category";

const API_URL = "http://localhost:3001";

export async function getCategories() : Promise<Category[]> {
    const response = await fetch(`${API_URL}/categories`);
    if (!response.ok) {
        throw new Error(`Error HTTP ${response.status}`)
    }
    const categories = await response.json();
    return categories as Category[];
}