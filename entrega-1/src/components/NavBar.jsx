import { AppBar, Toolbar, Typography, Box, Link } from '@mui/material';
import CartWidget from './CartWidget';
import MiTiendaIcon from '@mui/icons-material/StorefrontTwoTone';

const NavBar = () => {
  return (
    <AppBar position="static">
      <Toolbar>

        {/* Logo */}
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          <MiTiendaIcon sx={{ mr: 1 }} /> La tienda Romero
        </Typography>

        {/* Links */}
        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
          <Link href="#" color="inherit" underline="hover">
            Inicio
          </Link>
          <Link href="#" color="inherit" underline="hover">
            Productos
          </Link>
          <Link href="#" color="inherit" underline="hover">
            Nuestras redes
          </Link>

          {/* Carrito de compras*/}
          <CartWidget />
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default NavBar;