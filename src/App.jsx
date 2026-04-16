import { useState, useEffect } from "react";
import axios from "axios";
import ClienteForm from "./components/ClienteForm";
import VehiculoForm from "./components/VehiculoForm";
import "./App.css";

function App() {
  // Estados para controlar qué pestaña se ve y guardar los datos
  const [activeTab, setActiveTab] = useState("clientes");
  const [clientes, setClientes] = useState([]);
  const [vehiculos, setVehiculos] = useState([]);

  // Funciones para traer los datos desde FastAPI
  const cargarClientes = async () => {
    try {
      const res = await axios.get("http://localhost:8000/clientes/");
      setClientes(res.data);
    } catch (error) {
      console.error("Error al cargar clientes", error);
    }
  };

  const cargarVehiculos = async () => {
    try {
      const res = await axios.get("http://localhost:8000/vehiculos/");
      setVehiculos(res.data);
    } catch (error) {
      console.error("Error al cargar vehículos", error);
    }
  };

  // Se ejecuta automáticamente al abrir la página
  useEffect(() => {
    cargarClientes();
    cargarVehiculos();
  }, []);

  return (
    <div className="container">
      <header>
        <h1><i className="fas fa-car"></i> Taller Mecánico</h1>
        <p>Sistema de Gestión de Clientes y Vehículos</p>
      </header>

      {/* Pestañas de navegación */}
      <div className="tabs">
        <button
          className={`tab-btn ${activeTab === "clientes" ? "active" : ""}`}
          onClick={() => setActiveTab("clientes")}
        >
          <i className="fas fa-users"></i> Clientes
        </button>
        <button
          className={`tab-btn ${activeTab === "vehiculos" ? "active" : ""}`}
          onClick={() => setActiveTab("vehiculos")}
        >
          <i className="fas fa-truck"></i> Vehículos
        </button>
      </div>

      {/* CONTENIDO: PESTAÑA CLIENTES */}
      {activeTab === "clientes" && (
        <div className="tab-content active">
          <div className="section-header">
            <h2><i className="fas fa-user-plus"></i> Registrar Nuevo Cliente</h2>
          </div>
          
          {/* Aquí inyectamos tu formulario ya creado */}
          <div style={{ marginBottom: "30px" }}>
            <ClienteForm />
          </div>

          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Nombre</th>
                  <th>Teléfono</th>
                  <th>Email</th>
                </tr>
              </thead>
              <tbody>
                {clientes.length > 0 ? (
                  clientes.map((c) => (
                    <tr key={c.id_cliente}>
                      <td>{c.id_cliente}</td>
                      <td><strong>{c.nombre}</strong></td>
                      <td>{c.telefono}</td>
                      <td>{c.email}</td>
                    </tr>
                  ))
                ) : (
                  <tr><td colSpan="4" className="loading">Cargando clientes...</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* CONTENIDO: PESTAÑA VEHÍCULOS */}
      {activeTab === "vehiculos" && (
        <div className="tab-content active">
          <div className="section-header">
            <h2><i className="fas fa-list"></i> Vehículos Registrados</h2>
          </div>

          {/* AQUÍ AGREGAS EL NUEVO FORMULARIO */}
          <div style={{ marginBottom: "30px" }}>
            <VehiculoForm />
          </div>

          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Placa</th>
                  <th>Modelo</th>
                  <th>N. Serie</th>
                  <th>ID Cliente</th>
                </tr>
              </thead>
              <tbody>
                {vehiculos.length > 0 ? (
                  vehiculos.map((v) => (
                    <tr key={v.id_vehiculo}>
                      <td>{v.id_vehiculo}</td>
                      <td><strong>{v.placa}</strong></td>
                      <td>{v.modelo}</td>
                      <td>{v.nserie}</td>
                      <td>{v.cliente_id}</td>
                    </tr>
                  ))
                ) : (
                  <tr><td colSpan="5" className="loading">Cargando vehículos...</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;