import { Chip, Stack } from "@mui/material";
import type { Category } from "../models/category";


interface CategoryFilterProps {
    selectedId: number | null;
    onSelect: (CategoryId : number | null) => void;
    categories : Category[];
};


function CategoryFilter({selectedId, onSelect, categories} : CategoryFilterProps) {
    return(
        <Stack direction="row" spacing={1} sx={{paddingTop: 1.5, paddingInlineStart:2}}>
            <Chip label="Toutes" onClick={()=>onSelect(null)} color={selectedId === null ? "primary" :  "default"}/>
            {categories.map((categorie) => (
                <Chip color={selectedId === categorie.id ? "primary" : "default"} key={categorie.id} label={categorie.name} onClick={() => onSelect(categorie.id)}/>
            ))}            
        </Stack>
    );

};

export default CategoryFilter;