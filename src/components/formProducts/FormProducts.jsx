// Por ahora, es un componente súper simple. Solo muestra el HTML.
export function FormularioProducto({ datosForm, manejarCambio, manejarEnvio,manejarCambioImagen, loading })   
{
const formStyle = {
display: 'flex',
flexDirection: 'column',
maxWidth: '24rem',
margin: '3rem auto',
padding: '1.5rem',
border: '1px solid #ddd',
borderRadius: '8px',
gap: '16px'
};

return (
<form style={formStyle} onSubmit={manejarEnvio}>
<h3>Agregar Nuevo Producto</h3>
<div>
<label>Nombre del Producto:</label>

<input type="text" name="name" value={datosForm.name} onChange={manejarCambio} placeholder="Ej: Pollera larga" />
</div>
<div>
<label>Precio:</label>
<input type="number" name="price" value={datosForm.price} onChange={manejarCambio} placeholder="Ej: 95" />
</div>
<div>
<label>Stock:</label>
<input type="number" name="stock" value={datosForm.stock} onChange={manejarCambio} placeholder="Ej: 5" />
</div>
<div>
<label>Categoria:</label>
<input type="text" name="category" value={datosForm.category} onChange={manejarCambio} placeholder="Ej: Polleras" />
</div>
<div>
<label>Color:</label>
<input type="text" name="color" value={datosForm.color} onChange={manejarCambio} placeholder="Ej: Negra" />
</div>
<div>
<label>Imagen:</label>
<input type="file" name="image" onChange={manejarCambioImagen} placeholder="https://..." />
</div>
<button type="submit" disabled={loading}>{loading ? 'Guardando...' : 'Guardar Producto'}</button>
</form>
);
}
