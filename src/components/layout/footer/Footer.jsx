import React from "react";
import styles from "./Footer.module.css";
import { NosotrosListContainer } from "../../acercaDe/nosotrosListContainer/NosotrosListContainer";

function Footer(){
    return (
    <footer className={styles.footer}>
      <NosotrosListContainer Mensaje="Conoce a nuestro equipo" />
      <div className={styles.container}>
        <p>© 2026 TiendaVirtual. Todos los derechos reservados.</p>
      </div>
    </footer>
    )
};

export default Footer;
