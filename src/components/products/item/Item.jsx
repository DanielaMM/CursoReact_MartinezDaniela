import { useState } from "react";
import { createPortal } from "react-dom";
import styles from "./Item.module.css";

export function Item({ name, category, description, detalle, price, stock, size, color, image }) { 
const [cantidad, setCantidad] = useState(0);
const [mostrarDetalle, setMostrarDetalle] = useState(false);

const sumarCantidad = () => {
setCantidad((cantidadActual) => Math.min(cantidadActual + 1, stock));
};

const restarCantidad = () => {
setCantidad((cantidadActual) => Math.max(cantidadActual - 1, 0));
};

const abrirDetalle = () => {
setMostrarDetalle(true);
};

const cerrarDetalle = () => {
setMostrarDetalle(false);
};

const detallePopup = mostrarDetalle ? createPortal(
<div className={styles.modalOverlay} role="presentation" onClick={cerrarDetalle}>
<div className={styles.modal} role="dialog" aria-modal="true" aria-labelledby={`detalle-${name}`} onClick={(event) => event.stopPropagation()}>
<button className={styles.closeButton} type="button" onClick={cerrarDetalle} aria-label="Cerrar detalle">×</button>
<img className={styles.modalImage} src={image} alt={name} />
<div className={styles.modalContent}>
<p className={styles.modalCategory}>{category}</p>
<h3 className={styles.modalTitle} id={`detalle-${name}`}>{name}</h3>
<p className={styles.modalDescription}>{description}</p>
<p className={styles.modalDetail}>{detalle}</p>
<div className={styles.modalInfo}>
<span>Precio: ${price.toLocaleString('es-AR')}</span>
<span>Stock: {stock}</span>
<span>Talles: {size.join(', ')}</span>
<span>Color: {color}</span>
</div>
</div>
</div>
</div>,
document.body
) : null;

return ( 
<> 
<div className={styles.card}> 
<img className={styles.image} src={image} alt={name} width="150" height="150" /> 
<h3 className={styles.name}>{name}</h3> 
<p className={styles.price}>Precio: ${price.toLocaleString('es-AR')}</p> 
<p className={styles.stock}>Stock disponible: {stock}</p> 
<button className={styles.detailButton} type="button" onClick={abrirDetalle} aria-label={`Ver detalle de ${name}`}>
<svg className={styles.detailIcon} viewBox="0 0 24 24" aria-hidden="true">
<path d="M12 8.4a3.6 3.6 0 1 0 0 7.2 3.6 3.6 0 0 0 0-7.2Zm0 5.2a1.6 1.6 0 1 1 0-3.2 1.6 1.6 0 0 1 0 3.2Z" />
<path d="M20.5 13.4v-2.8l-2.2-.4a6.9 6.9 0 0 0-.7-1.6l1.3-1.8-2-2-1.8 1.3c-.5-.3-1-.5-1.6-.7L13.1 3h-2.8L10 5.4c-.6.2-1.1.4-1.6.7L6.6 4.8l-2 2 1.3 1.8c-.3.5-.5 1-.7 1.6l-2.2.4v2.8l2.2.4c.2.6.4 1.1.7 1.6l-1.3 1.8 2 2 1.8-1.3c.5.3 1 .5 1.6.7l.4 2.4h2.8l.4-2.4c.6-.2 1.1-.4 1.6-.7l1.8 1.3 2-2-1.3-1.8c.3-.5.5-1 .7-1.6l2.1-.4Zm-4.1-.6-.2.7c-.2.7-.5 1.3-.9 1.8l-.4.6.9 1.2-.4.4-1.3-.9-.6.4c-.6.4-1.2.7-1.8.8l-.7.2-.3 1.6h-.6l-.3-1.6-.7-.2c-.7-.2-1.3-.5-1.8-.8l-.6-.4-1.3.9-.4-.4.9-1.2-.4-.6c-.4-.6-.7-1.2-.9-1.8l-.2-.7-1.5-.3v-.6l1.5-.3.2-.7c.2-.7.5-1.3.9-1.8l.4-.6-.9-1.2.4-.4 1.3.9.6-.4c.6-.4 1.2-.7 1.8-.8l.7-.2.3-1.6h.6l.3 1.6.7.2c.7.2 1.3.5 1.8.8l.6.4 1.3-.9.4.4-.9 1.2.4.6c.4.6.7 1.2.9 1.8l.2.7 1.5.3v.6l-1.5.3Z" />
</svg>
Detalle
</button>
<div className={styles.counter}>
<button className={styles.counterButton} type="button" onClick={restarCantidad} disabled={cantidad === 0}>-</button>
<span className={styles.quantity}>{cantidad}</span>
<button className={styles.counterButton} type="button" onClick={sumarCantidad} disabled={cantidad === stock}>+</button>
</div>
<button className={styles.button}>Comprar</button> 
</div> 
{detallePopup}
</>
); 
} 
