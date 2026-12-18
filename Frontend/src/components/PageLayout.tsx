import logo from "../assets/miammiam.png"
import { AppBar, Button, Container, Toolbar, Typography } from "@mui/material";
import { Link, Outlet } from "react-router";

interface PageLayoutProps {
    title: string;
    favoriteCount : number;
}


const PageLayout = ({ title, favoriteCount } : PageLayoutProps) => {
    return (
    <>
        <AppBar position="static">
            <Toolbar>
                <img src={logo} alt="logo" style={{height:40, marginRight:16}} />
                <Typography variant="h6" component="h1" sx={{paddingRight:2}}>
                        {title}
                </Typography>
                <Button component={Link} to="/" color="inherit"> Affichez la liste de recette </Button>
                <Button component={Link} to="/recipes/new" color="inherit"> Cree une nouvelle recette </Button>
            </Toolbar>
        </AppBar>
        <Container sx={{paddingTop:1.5}}>{favoriteCount} recette(s) favoris</Container>
        <Container><Outlet/></Container>
        <footer>&copy; 2026 MiamMiam</footer>
    </>
    );
};

export default PageLayout;

