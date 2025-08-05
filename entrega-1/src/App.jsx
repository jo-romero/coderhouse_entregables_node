import React from 'react';
import NavBar from './components/NavBar';
import ItemListContainer from './components/ItemListContainer';

const App = () => {
  return (
    <>
      <NavBar />
      {/* armo mi prop "propMensaje" que se lo paso a ItemListContainer y él lo muestra*/}
      <ItemListContainer propMensaje="¡Bienvenido a La tienda Romero! (mi prop)" />
    </>
  );
};

export default App;