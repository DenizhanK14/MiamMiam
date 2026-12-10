import { IconButton } from "@mui/material";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";


interface FavoriteButtonProps {
    isFavorite : boolean;
    onToggle : () => void;
}

const FavoriteButton = ({isFavorite, onToggle} : FavoriteButtonProps) => {
    return (
        <IconButton sx={{ color:"#cd0f0f"}} onClick={onToggle}>
            {isFavorite ? <FavoriteIcon /> : <FavoriteBorderIcon />}
        </IconButton>
    );
};

export default FavoriteButton;