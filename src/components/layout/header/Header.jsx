import { Link } from "react-router-dom";
import styles from "./Header.module.css";

function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <h1 className={styles.logo}>TiendaVirtual</h1>

        <div className={styles.actions}>
          {/* <button className={styles.button}>
            Inicio
          </button>
          <button className={styles.button}>
            Carrito
          </button>
           <button className={styles.button}>
            Nuevo Producto
          </button> */}
          <li><Link to="/" className={styles.button}>Inicio</Link></li>
          <li><Link to="/productos" className={styles.button}>Productos</Link></li>
          <li><Link to="/nuevo-producto" className={styles.button}>Nuevo Producto</Link></li>
        </div>
      </div>
    </header>
  )
};

export default Header;
