import { Typography } from "@mui/material";
import { useEffect } from "react";

function NotFoundPage() {
    
    useEffect(() => {
        document.title = "MiamMiam";
    }, []);

    return(
        <Typography variant="h4" component="h1">
        Page Introuvable
        </Typography>
    )
}

export default NotFoundPage;