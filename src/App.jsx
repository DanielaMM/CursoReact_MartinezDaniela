import Layout  from './components/layout/Layout';
import { FormContainer } from './components/formContainer/FormContainer';
import { ItemListContainer } from './components/products/itemListContainer/ItemListContainer';
import './App.css'
import { Routes, Route } from 'react-router-dom';

function App() {
  return (
   <Routes>
    <Route path='/' element={<Layout />}>
      <Route index element={<h1 className="tituloPrincipal">Bienvenidos a la Tienda Virtual</h1>} />
      <Route path="productos" element={<ItemListContainer Mensaje="Nuestros productos destacados" />} />
      <Route path='nuevo-producto' element={<FormContainer />} />
     </Route>
   </Routes>
  )
}

export default App
