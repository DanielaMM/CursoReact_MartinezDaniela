import { useState } from "react";
import { FormularioProducto } from "../formProducts/FormProducts";

export function FormContainer() {
    const [datosForm, setDatosForm] = useState({
        name: '',
        price: '',
        stock: '',
        category: '',
        color: ''
    });
    // 1. Nuevo estado para el archivo de imagen
    const [imagenFile, setImagenFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const manejarCambio = (e) => {
        const { name, value } = e.target;
        setDatosForm({
            ...datosForm,
            [name]: value
        });
    };



    // 2. Nueva función para manejar el cambio del input de tipo "file"
    const manejarCambioImagen = (e) => {
        const file = e.target.files[0];
        setImagenFile(file);
    };

    const manejarEnvio = async (evento) => {
        evento.preventDefault();
        // Validamos que el usuario haya seleccionado una imagen
        if (!imagenFile) {
            alert("Por favor, selecciona una imagen para el producto.");
            return;
        }
        setLoading(true);
        // --- Lógica para subir la imagen a Imgbb ---
        const apiKey = '9728c40b54115efb03d11a3793096847'; // 🚨 ¡Reemplazá esto con tu clave!
        const formData = new FormData();
        formData.append('image', imagenFile);
        try {
            console.log("Subiendo imagen a Imgbb...");
            const respuestaImgbb = await
                fetch(`https://api.imgbb.com/1/upload?key=${apiKey}`, {
                    method: 'POST',
                    body: formData,
                });
            const datosImgbb = await respuestaImgbb.json();
            if (datosImgbb.success) {
                console.log("Imagen subida con éxito. URL:", datosImgbb.data.url);
                // Unimos la URL de la imagen con el resto de los datos del formulario.
                const productoCompleto = {
                    ...datosForm,
                    // Agregamos la URL obtenida
                    urlImagen: datosImgbb.data.url
                };

                // Por el momento hacemos un console.log
                console.log('Enviando los siguientes datos COMPLETOS a la API:',
                    productoCompleto);
            } else {
                throw new Error('La subida de la imagen a Imgbb falló.');
            }
        } catch (error) {
            console.error("Error en el proceso de envío:", error);
            alert("Hubo un error al subir la imagen. Por favor, intentá de nuevo.");
        } finally {
            setLoading(false);
        }
    };
    return (
        <div>
            <FormularioProducto
                datosForm={datosForm}
                manejarCambio={manejarCambio}
                manejarEnvio={manejarEnvio}
                manejarCambioImagen={manejarCambioImagen}
                loading={loading}
            />
        </div>
    );
}
