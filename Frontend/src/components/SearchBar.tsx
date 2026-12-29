import {Stack, TextField, Typography } from "@mui/material";

interface SearchBarProps {
    value: string;
    onChange: (value: string)  => void;
    isSearching : boolean;
}

function SearchBar ({value, onChange, isSearching} : SearchBarProps) {
    return (
        <Stack sx={{paddingTop:1.5}}>
            <TextField label="Rechercher une recette" value={value} onChange={(e) => onChange(e.target.value)}/>
            {isSearching && <Typography>Recherche...</Typography>}
        </Stack>
    )
    
}

export default SearchBar;