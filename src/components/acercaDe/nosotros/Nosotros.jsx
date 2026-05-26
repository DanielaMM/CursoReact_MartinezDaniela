import styles from "./Nosotros.module.css";

export function Nosotros({ nombre, apellido, puesto, mail, avatar, sexo }) {
const sexoClass = sexo === "Femenino" ? styles.femenino : styles.masculino;
return ( 
    
<div className={`${styles.card} ${sexoClass}`}> 
<img className={styles.image} src={avatar} alt={nombre} width="50" height="50" /> 
<h3 className={styles.nombre}>{nombre} {apellido}</h3> 
<p className={styles.puesto}>Puesto: {puesto}</p> 
<p className={styles.mail}>Email: {mail}</p>
</div> 
); 
} 
