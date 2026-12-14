import React, { useState, useEffect } from 'react';

const URL_API = 'http://localhost:8081/api/v1';

const REGIONES_COMUNAS = {
  'Región de Arica y Parinacota': ['Arica', 'Camarones', 'Putre', 'General Lagos'],
  'Región de Tarapacá': ['Iquique', 'Alto Hospicio', 'Pozo Almonte', 'Pica', 'Huara'],
  'Región de Antofagasta': ['Antofagasta', 'Calama', 'Tocopilla', 'Mejillones', 'San Pedro de Atacama'],
  'Región de Atacama': ['Copiapó', 'Vallenar', 'Caldera', 'Chañaral', 'Diego de Almagro'],
  'Región de Coquimbo': ['La Serena', 'Coquimbo', 'Ovalle', 'Illapel', 'Vicuña', 'Salamanca'],
  'Región de Valparaíso': [
    'Valparaíso', 'Viña del Mar', 'Quilpué', 'Villa Alemana', 'Concón',
    'San Antonio', 'Quillota', 'Los Andes', 'San Felipe', 'Limache'
  ],
  'Región Metropolitana': [
    'Santiago', 'La Granja', 'La Florida', 'Puente Alto', 'Maipú',
    'Las Condes', 'Providencia', 'Ñuñoa', 'San Bernardo', 'San Miguel',
    'Macul', 'Peñalolén', 'La Cisterna', 'El Bosque', 'San Ramón',
    'Pudahuel', 'Quilicura', 'Recoleta', 'Independencia', 'Estación Central',
    'La Pintana', 'Lo Espejo', 'Pedro Aguirre Cerda', 'Cerrillos', 'Renca'
  ],
  "Región de O'Higgins": ['Rancagua', 'Machalí', 'San Fernando', 'Rengo', 'Santa Cruz', 'San Vicente'],
  'Región del Maule': ['Talca', 'Curicó', 'Linares', 'Constitución', 'Cauquenes', 'Molina'],
  'Región de Ñuble': ['Chillán', 'Chillán Viejo', 'San Carlos', 'Bulnes', 'Quirihue'],
  'Región del Biobío': [
    'Concepción', 'Talcahuano', 'San Pedro de la Paz', 'Chiguayante',
    'Coronel', 'Los Ángeles', 'Hualpén', 'Lota', 'Tomé'
  ],
  'Región de La Araucanía': ['Temuco', 'Padre Las Casas', 'Villarrica', 'Pucón', 'Angol', 'Victoria'],
  'Región de Los Ríos': ['Valdivia', 'La Unión', 'Río Bueno', 'Panguipulli', 'Mariquina'],
  'Región de Los Lagos': ['Puerto Montt', 'Puerto Varas', 'Osorno', 'Castro', 'Ancud', 'Quellón'],
  'Región de Aysén': ['Coyhaique', 'Aysén', 'Chile Chico', 'Cochrane'],
  'Región de Magallanes': ['Punta Arenas', 'Puerto Natales', 'Porvenir', 'Cabo de Hornos']
};

export default function VistaPerfil({ cambiarVista }) {
  const emailUsuario = localStorage.getItem('usuarioEmail') || '';
  const nombreUsuario = localStorage.getItem('usuarioNombre') || 'Cliente Nato Sports';

  const [region, setRegion] = useState('');
  const [comuna, setComuna] = useState('');
  const [calle, setCalle] = useState('');
  const [mensajeGuardado, setMensajeGuardado] = useState('');
  const [boletas, setBoletas] = useState([]);
  const [cargandoBoletas, setCargandoBoletas] = useState(false);

  useEffect(() => {
    // Cargar dirección guardada previamente
    try {
      const dirGuardada = JSON.parse(localStorage.getItem('direccionEnvio') || 'null');
      if (dirGuardada) {
        if (dirGuardada.region && REGIONES_COMUNAS[dirGuardada.region]) {
          setRegion(dirGuardada.region);
        }
        if (dirGuardada.comuna) setComuna(dirGuardada.comuna);
        if (dirGuardada.calle) setCalle(dirGuardada.calle);
      }
    } catch {
      // Ignora si no hay datos previos
    }

    // Cargar historial de compras del usuario desde el backend
    const obtenerBoletas = async () => {
      if (!emailUsuario) return;
      setCargandoBoletas(true);
      try {
        const res = await fetch(`${URL_API}/boletas?email=${encodeURIComponent(emailUsuario)}`);
        if (res.ok) {
          const data = await res.json();
          setBoletas(Array.isArray(data) ? data : []);
        }
      } catch (err) {
        console.error('Error al cargar historial de compras:', err);
      } finally {
        setCargandoBoletas(false);
      }
    };

    obtenerBoletas();
  }, [emailUsuario]);

  const manejarCambioRegion = (e) => {
    setRegion(e.target.value);
    setComuna(''); // Reinicia comuna al cambiar región
    setMensajeGuardado('');
  };

  const guardarDireccion = (e) => {
    e.preventDefault();
    if (!region || !comuna) {
      alert('Por favor selecciona una Región y una Comuna.');
      return;
    }

    const nuevaDireccion = {
      region,
      comuna,
      calle: calle.trim(),
      completa: calle.trim() ? `${calle.trim()}, ${comuna}, ${region}` : `${comuna}, ${region}`
    };

    localStorage.setItem('direccionEnvio', JSON.stringify(nuevaDireccion));
    setMensajeGuardado('Dirección guardada correctamente.');
    setTimeout(() => setMensajeGuardado(''), 3500);
  };

  if (!emailUsuario) {
    return (
      <div className="container py-5 text-center">
        <h3>No has iniciado sesión</h3>
        <p className="text-muted">Inicia sesión para ver tu perfil y configurar tu dirección de envío.</p>
        <button
          className="btn btn-primary mt-2"
          onClick={() => cambiarVista && cambiarVista('iniciar-sesion')}
        >
          Ir a Iniciar Sesión
        </button>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <h2 className="mb-4">Mi Perfil</h2>

      <div className="row g-4">
        {/* Datos del Usuario y Dirección */}
        <div className="col-lg-6">
          <div className="card shadow-sm p-4 mb-4">
            <h5 className="mb-3">Datos Personales</h5>
            <p className="mb-1"><strong>Nombre:</strong> {nombreUsuario}</p>
            <p className="mb-0"><strong>Correo:</strong> {emailUsuario}</p>
          </div>

          <div className="card shadow-sm p-4">
            <h5 className="mb-3">Dirección de Envío</h5>
            <form onSubmit={guardarDireccion}>
              <div className="mb-3">
                <label className="form-label fw-bold small">Región</label>
                <select
                  className="form-select"
                  value={region}
                  onChange={manejarCambioRegion}
                  required
                >
                  <option value="">Selecciona tu región...</option>
                  {Object.keys(REGIONES_COMUNAS).map((reg) => (
                    <option key={reg} value={reg}>
                      {reg}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mb-3">
                <label className="form-label fw-bold small">Comuna</label>
                <select
                  className="form-select"
                  value={comuna}
                  onChange={(e) => {
                    setComuna(e.target.value);
                    setMensajeGuardado('');
                  }}
                  disabled={!region}
                  required
                >
                  <option value="">
                    {region ? 'Selecciona tu comuna...' : 'Primero elige una región'}
                  </option>
                  {region &&
                    REGIONES_COMUNAS[region].map((com) => (
                      <option key={com} value={com}>
                        {com}
                      </option>
                    ))}
                </select>
              </div>

              <div className="mb-3">
                <label className="form-label fw-bold small">Calle y Número (Opcional)</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Ej: Av. Santa Rosa 8450, Depto 302"
                  value={calle}
                  onChange={(e) => setCalle(e.target.value)}
                />
              </div>

              {mensajeGuardado && (
                <div className="alert alert-success py-2 small" role="alert">
                  {mensajeGuardado}
                </div>
              )}

              <button type="submit" className="btn btn-primary w-100">
                Guardar Dirección
              </button>
            </form>
          </div>
        </div>

        {/* Historial de Compras */}
        <div className="col-lg-6">
          <div className="card shadow-sm p-4">
            <h5 className="mb-3">Historial de Compras</h5>

            {cargandoBoletas ? (
              <p className="text-muted">Cargando tus compras...</p>
            ) : boletas.length === 0 ? (
              <p className="text-muted mb-0">Aún no tienes compras registradas.</p>
            ) : (
              <div className="d-flex flex-column gap-3">
                {boletas.map((boleta) => (
                  <div key={boleta.id} className="border rounded p-3 bg-light">
                    <div className="d-flex justify-content-between align-items-center mb-1">
                      <strong>Boleta #{boleta.id}</strong>
                      <span className="badge bg-success">{boleta.estado || 'PAGADO'}</span>
                    </div>
                    <div className="small text-muted mb-1">
                      Fecha: {boleta.fecha ? new Date(boleta.fecha).toLocaleString('es-CL') : 'Reciente'}
                    </div>
                    {boleta.direccionEnvio && (
                      <div className="small text-muted mb-1">
                        Envío: {boleta.direccionEnvio}
                      </div>
                    )}
                    <div className="fw-bold text-end mt-2">
                      Total: ${Number(boleta.total || 0).toLocaleString('es-CL')}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}