import type { ReactNode } from "react";
import logo from "../assets/miammiam.png"
import { AppBar, Container, Toolbar, Typography } from "@mui/material";

interface PageLayoutProps {
    title: string;
    children : ReactNode;
    favoriteCount : number;
}


const PageLayout = ({ title, children, favoriteCount } : PageLayoutProps) => {
    return (
    <div className="page">
        <img src={logo} width="50%" alt="logo"/>
        <AppBar position="static">
            <Toolbar>
                <Typography variant="h6" component="h1">
                    {title}
                </Typography>
            </Toolbar>
        </AppBar>
        <Container sx={{paddingTop:1.5}}>{favoriteCount} recette(s) favoris</Container>
        <Container>{children}</Container>
        <footer>&copy; 2026 MiamMiam</footer>
    </div>
    );
};

export default PageLayout;

