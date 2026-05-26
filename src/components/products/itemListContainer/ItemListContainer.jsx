import { useEffect, useState } from "react";
import { ItemList } from "../itemList/Itemlist"; 
import styles from './itemListContainer.module.css';

export function ItemListContainer({ Mensaje }) { 
const [productos, setProductos] = useState([]);
const [error, setError] = useState(null); 
const [cargando, setCargando] = useState(true); 


useEffect(() => {
fetch('/data/products.json')
.then((respuesta) => respuesta.json())
.then((datos) => {
console.log('Productos cargados:', datos);
setProductos(datos);
})
.catch((error) => {
console.error('Hubo un error cargando los productos:', error);
setError(error.message);
})
.finally(() => {
setCargando(false);
});
}, []);

return ( 
<section className={styles.section}> 
<h2 className={styles.subtitulo}>{Mensaje}</h2> 
<div className={styles.productos}> 
<ItemList productos={productos} /> 
</div> 
</section> 
);} 
