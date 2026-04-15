import { useState } from "react";
import axios from "axios";

function ClienteForm() {
  const [formData, setFormData] = useState({
    nombre: "",
    telefono: "",
    email: "",
  });

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:8000/clientes/", formData);
    alert("Cliente registrado con éxito");
  };

  return (
    <form onSubmit={handleSubmit} className="formulario">
      <input name="nombre" placeholder="Nombre" onChange={handleChange} />
      <input name="telefono" placeholder="Teléfono" onChange={handleChange} />
      <input name="email" placeholder="Email" onChange={handleChange} />
      <button type="submit">Registrar Cliente</button>
    </form>
  );
}

export default ClienteForm;