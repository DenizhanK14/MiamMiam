import {Stack, TextField } from "@mui/material";

interface SearchBarProps {
    value: string;
    onChange: (value: string)  => void;
}

function SearchBar ({value, onChange} : SearchBarProps) {
    return (
        <Stack sx={{paddingTop:1.5}}>
            <TextField label="Rechercher une recette" value={value} onChange={(e) => onChange(e.target.value)}/>
        </Stack>
    )
    
}

export default SearchBar;