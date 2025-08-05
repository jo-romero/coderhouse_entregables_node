import { Container, Typography } from '@mui/material';

const ItemListContainer = ({ propMensaje }) => {
  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" align="center">
        {propMensaje}
      </Typography>
    </Container>
  );
};

export default ItemListContainer;