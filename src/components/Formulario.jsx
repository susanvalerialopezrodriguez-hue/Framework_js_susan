import { useForm } from "react-hook-form";

const Formulario = () => {
    const { register, handleSubmit } = useForm();

    const onSubmit = (data) => {
        console.log(data);
    };

    return (
        <div className="formulario">
            <h2>Formulario</h2>

            <form onSubmit={handleSubmit(onSubmit)}>

                <div className="campo">
                    <label>Nombre:</label>
                    <input
                        type="text"
                        {...register("nombre", {
                            required: true,
                            maxLength: 50
                        })}
                    />
                    <span>Este campo es requerido</span>
                </div>

                <div className="campo">
                    <label>Dirección:</label>
                    <input
                        type="text"
                        {...register("direccion", {
                            required: true,
                            maxLength: 50
                        })}
                    />
                    <span>Este campo es requerido</span>
                </div>

                <div className="campo">
                    <label>Edad:</label>
                    <input
                        type="text"
                        {...register("edad", {
                            required: true,
                            maxLength: 50
                        })}
                    />
                    <span>Este campo es requerido</span>
                </div>

                <div className="campo">
                    <label>Nacionalidad:</label>
                    <select {...register("nacionalidad", { required: true })}>
                        <option value="">Seleccione una Nacionalidad...</option>
                        <option value="co">Colombiana</option>
                        <option value="eu">Estadounidense</option>
                        <option value="es">Española</option>
                        <option value="al">Alemana</option>
                        <option value="it">Italiana</option>
                        <option value="ke">Keniana</option>
                        <option value="om">Omaní</option>
                        <option value="af">Afgana</option>
                    </select>
                </div>

                <input type="submit" value="ENVIAR" />

            </form>
        </div>
    );
};

export default Formulario;