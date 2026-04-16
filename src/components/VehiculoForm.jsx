import { useState } from "react";
import axios from "axios";

function VehiculoForm() {
  const [formData, setFormData] = useState({
    placa: "",
    modelo: "",
    nserie: "",
    cliente_id: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Tu backend pide el cliente_id en la URL
      await axios.post(
        `http://localhost:8000/clientes/${formData.cliente_id}/vehiculos/`,
        {
          placa: formData.placa,
          modelo: formData.modelo,
          nserie: formData.nserie,
        }
      );
      alert("Vehículo registrado con éxito");
    } catch (error) {
      alert("Error al registrar vehículo. Asegúrate de que el ID del cliente exista.");
      console.error(error);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '20px' }}>
      <h3 style={{ margin: '0' }}><i className="fas fa-plus-circle"></i> Registrar Nuevo Vehículo</h3>
      <input name="placa" placeholder="Placa (ej. ABC-123)" onChange={handleChange} required style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }} />
      <input name="modelo" placeholder="Modelo (ej. Grantorino)" onChange={handleChange} required style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }} />
      <input name="nserie" placeholder="Número de Serie" onChange={handleChange} required style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }} />
      <input name="cliente_id" type="number" placeholder="ID del Cliente (Dueño)" onChange={handleChange} required style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }} />
      <button type="submit" style={{ backgroundColor: '#667eea', color: 'white', padding: '10px', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}>
        Registrar Vehículo
      </button>
    </form>
  );
}

export default VehiculoForm;