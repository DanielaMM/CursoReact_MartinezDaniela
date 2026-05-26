import  { useEffect, useState } from 'react';
import { NosotrosList } from '../nosotrosList/NosotrosList';
import styles from './NosotrosListContainer.module.css';

export function NosotrosListContainer({ Mensaje }) {
    const [equipo, setEquipo] = useState([]);
    const [error, setError] = useState(null);
    const [cargando, setCargando] = useState(true); 

    useEffect(() => {
        fetch('/data/nosotros.json')
            .then((respuesta) => respuesta.json())      
            .then((datos) => {
                console.log('Equipo cargado:', datos);
                setEquipo(datos);
            })
            .catch((error) => {
                console.error('Hubo un error cargando el equipo:', error);
                setError(error.message);
            })
            .finally(() => {
                setCargando(false);
            });     
    }, []);
    return ( 
    <section className={styles.section}> 
    <h2 className={styles.subtitulo}>{Mensaje}</h2> 
    <div className={styles.equipo}> 
    <NosotrosList equipo={equipo} /> 
    </div> 
    </section> 
    );
}
    
