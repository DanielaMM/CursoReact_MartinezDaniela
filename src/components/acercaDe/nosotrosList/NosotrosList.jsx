import  {Nosotros} from '../nosotros/Nosotros';
import styles from './NosotrosList.module.css';

export function NosotrosList({ equipo }) {       
return (
<div className={styles.grid}> 
{equipo.map(persona => ( 
<Nosotros key={persona.id} {...persona} /> 
))} 
</div> 
);
}
