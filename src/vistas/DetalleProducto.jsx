import React, { useState } from 'react';

export default function DetalleProducto({ producto, agregarAlCarrito, cambiarVista }) {
  const [cantidad, setCantidad] = useState(1);
  const [avisoAgregado, setAvisoAgregado] = useState(false);

  if (!producto) {
    return (
      <div className="container my-5 text-center">
        <div className="card card-inprime p-5 bg-white mx-auto" style={{ maxWidth: '500px' }}>
          <h4 className="fw-bold mb-3" style={{ color: '#0D1B2A' }}>
            No hay un modelo seleccionado
          </h4>
          <p className="text-muted mb-4">
            Selecciona una figura o prototipo desde el catálogo para ver sus especificaciones.
          </p>
          <button
            className="btn btn-inprime"
            onClick={() => cambiarVista && cambiarVista('categorias')}
          >
            Volver al Catálogo
          </button>
        </div>
      </div>
    );
  }

  const categoriaNombre = producto.categoria?.nombre || 'Figuras';
  const esPrototipo = categoriaNombre.toLowerCase() === 'prototipos';

  const especificaciones = esPrototipo
    ? {
        material: 'PETG Técnico / TPU Flexible de alta resistencia',
        relleno: '40% - 60% (Patrón Giroide estructural)',
        resolucion: '0.16 mm - 0.20 mm (Calibración dimensional)',
        tiempo: '3 a 5 días hábiles según complejidad'
      }
    : {
        material: 'PLA Premium / Resina UV de alta definición',
        relleno: '15% - 20% con acabado superficial lijado y pintado',
        resolucion: '0.12 mm (Detalle fino sin líneas visibles)',
        tiempo: '2 a 4 días hábiles bajo pedido'
      };

  const manejarAgregar = () => {
    for (let i = 0; i < cantidad; i++) {
      agregarAlCarrito(producto);
    }
    setAvisoAgregado(true);
    setTimeout(() => setAvisoAgregado(false), 2500);
  };

  return (
    <div className="container my-5">
      <button
        type="button"
        className="btn btn-outline-inprime btn-sm mb-4"
        onClick={() => cambiarVista && cambiarVista('categorias')}
      >
        ← Volver al Catálogo
      </button>

      <div className="card card-inprime bg-white p-4 p-md-5 shadow-sm">
        <div className="row g-4 align-items-center">
          {/* Imagen del producto */}
          <div className="col-lg-6 text-center">
            <img
              src={producto.imagen || '/logoinprime.jfif'}
              alt={producto.nombre}
              className="img-fluid rounded-4 shadow-sm"
              style={{ maxHeight: '420px', width: '100%', objectFit: 'cover' }}
              onError={(e) => { e.target.src = '/logoinprime.jfif'; }}
            />
          </div>

          {/* Información y ficha técnica */}
          <div className="col-lg-6">
            <span
              className={`badge mb-2 px-3 py-2 ${
                esPrototipo ? 'bg-info text-dark' : 'bg-dark'
              }`}
            >
              Categoría: {categoriaNombre}
            </span>

            <h2 className="fw-bold mb-2" style={{ color: '#0D1B2A' }}>
              {producto.nombre}
            </h2>

            <p className="fs-3 fw-bold mb-3" style={{ color: '#4A6FA5' }}>
              ${Number(producto.precio).toLocaleString('es-CL')}
            </p>

            <p className="text-muted mb-4">
              {esPrototipo
                ? 'Pieza funcional fabricada mediante impresión 3D de precisión para validación mecánica, pruebas de ajuste y prototipado rápido a pedido.'
                : 'Figura conmemorativa fabricada a pedido en talleres In.Prime con control de calidad capa por capa, post-procesado y terminación profesional.'}
            </p>

            {/* Tabla de especificaciones técnicas 3D */}
            <div className="bg-light rounded-3 p-3 mb-4 border">
              <h6 className="fw-bold mb-2" style={{ color: '#0D1B2A' }}>
                Especificaciones de Fabricación 3D
              </h6>
              <ul className="list-unstyled small mb-0">
                <li className="mb-1">
                  <strong>Material:</strong> {especificaciones.material}
                </li>
                <li className="mb-1">
                  <strong>Relleno interno (Infill):</strong> {especificaciones.relleno}
                </li>
                <li className="mb-1">
                  <strong>Resolución de capa:</strong> {especificaciones.resolucion}
                </li>
                <li>
                  <strong>Tiempo estimado de entrega:</strong> {especificaciones.tiempo}
                </li>
              </ul>
            </div>

            {/* Selector de cantidad y botón de compra */}
            <div className="d-flex flex-wrap align-items-center gap-3 mb-3">
              <div className="input-group" style={{ width: '140px' }}>
                <button
                  type="button"
                  className="btn btn-outline-secondary"
                  onClick={() => setCantidad((prev) => Math.max(1, prev - 1))}
                  disabled={producto.stock <= 0}
                >
                  -
                </button>
                <input
                  type="text"
                  className="form-control text-center fw-bold"
                  value={cantidad}
                  readOnly
                />
                <button
                  type="button"
                  className="btn btn-outline-secondary"
                  onClick={() =>
                    setCantidad((prev) => Math.min(producto.stock || 1, prev + 1))
                  }
                  disabled={producto.stock <= 0 || cantidad >= producto.stock}
                >
                  +
                </button>
              </div>

              <button
                type="button"
                className="btn btn-inprime btn-lg flex-grow-1"
                onClick={manejarAgregar}
                disabled={producto.stock <= 0}
              >
                {producto.stock > 0 ? 'Agregar al Carrito' : 'Producto Agotado'}
              </button>
            </div>

            <div className="small text-muted">
              Disponibilidad inmediata: <strong>{producto.stock} unidades</strong>
            </div>

            {avisoAgregado && (
              <div className="alert alert-success py-2 mt-3 mb-0" role="alert">
                ¡Se agregó <strong>{producto.nombre}</strong> ({cantidad} un.) al carrito!
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}