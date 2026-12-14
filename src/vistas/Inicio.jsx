import React from 'react';

import '/css/inicio.css';

export default function Inicio({ productos = [], cambiarVista, agregarAlCarrito, verDetalle }) {
  const destacados = productos.slice(0, 3);

  return (
    <div className="container my-4">
      {/* HERO BANNER CON MASCOTA IN.PRIME */}
      <div className="hero-inprime p-4 p-md-5 mb-5 shadow">
        <div className="row align-items-center">
          <div className="col-lg-7">
            <span className="badge badge-inprime px-3 py-2 mb-3">
              Impresión 3D a Pedido • Figuras y Prototipos
            </span>
            <h1 className="display-5 fw-bold mb-3">
              Materializamos tus ideas en <span style={{ color: '#38BDF8' }}>In.Prime</span>
            </h1>
            <p className="lead mb-4 text-light">
              Fabricación de figuras personalizadas, trofeos conmemorativos y prototipos funcionales
              de alta precisión en PLA, PETG y Resina.
            </p>
            <div className="d-flex flex-wrap gap-3">
              <button
                className="btn btn-light btn-lg fw-bold text-dark"
                onClick={() => cambiarVista('categorias')}
              >
                Ver Catálogo 3D
              </button>
              <button
                className="btn btn-outline-light btn-lg"
                onClick={() => cambiarVista('blogs')}
              >
                Guía de Materiales
              </button>
            </div>
          </div>

          <div className="col-lg-5 text-center mt-4 mt-lg-0">
            <img
              src="/mascota-impresora.jpg"
              alt="Mascota In.Prime operando impresora 3D"
              className="img-fluid rounded-4 shadow-lg"
              style={{ maxHeight: '320px', objectFit: 'cover', border: '3px solid #38BDF8' }}
              onError={(e) => { e.target.src = '/logoinprime.jfif'; }}
            />
          </div>
        </div>
      </div>

      {/* SECCIÓN DE ESPECIALIDADES */}
      <div className="row g-4 mb-5">
        <div className="col-md-6">
          <div className="card card-inprime h-100 p-4 bg-white">
            <div className="d-flex align-items-center gap-3 mb-3">
              <img
                src="/mascota-cubo.jpg"
                alt="Figuras a pedido"
                className="rounded-3"
                style={{ width: '72px', height: '72px', objectFit: 'cover' }}
              />
              <div>
                <h4 className="mb-1 fw-bold" style={{ color: '#0D1B2A' }}>Figuras y Trofeos a Pedido</h4>
                <span className="badge bg-primary">Categoría: Figuras</span>
              </div>
            </div>
            <p className="text-muted mb-3">
              Modelos coleccionables, copas, medallas grabadas y galardones corporativos con acabados
              metálicos y pintura detallada.
            </p>
            <button
              className="btn btn-outline-inprime btn-sm align-self-start"
              onClick={() => cambiarVista('categorias')}
            >
              Explorar Figuras →
            </button>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card card-inprime h-100 p-4 bg-white">
            <div className="d-flex align-items-center gap-3 mb-3">
              <img
                src="/mascota-taller.jpg"
                alt="Prototipos funcionales"
                className="rounded-3"
                style={{ width: '72px', height: '72px', objectFit: 'cover' }}
              />
              <div>
                <h4 className="mb-1 fw-bold" style={{ color: '#0D1B2A' }}>Prototipos Funcionales</h4>
                <span className="badge bg-info text-dark">Categoría: Prototipos</span>
              </div>
            </div>
            <p className="text-muted mb-3">
              Validación de diseño industrial, piezas mecánicas a medida y prototipado rápido en
              filamentos técnicos de alta resistencia.
            </p>
            <button
              className="btn btn-outline-inprime btn-sm align-self-start"
              onClick={() => cambiarVista('contacto')}
            >
              Cotizar Proyecto →
            </button>
          </div>
        </div>
      </div>

      {/* TRABAJOS DESTACADOS */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3 className="fw-bold" style={{ color: '#0D1B2A' }}>Trabajos Terminados Destacados</h3>
        <button className="btn btn-link text-decoration-none" onClick={() => cambiarVista('categorias')}>
          Ver todos →
        </button>
      </div>

      <div className="row g-4">
        {destacados.map((prod) => (
          <div className="col-md-4" key={prod.id}>
            <div className="card card-inprime h-100 bg-white">
              <img
                src={prod.imagen || '/logoinprime.jfif'}
                className="card-img-top"
                alt={prod.nombre}
                style={{ height: '230px', objectFit: 'cover' }}
              />
              <div className="card-body d-flex flex-column">
                <span className="badge bg-secondary align-self-start mb-2">
                  {prod.categoria?.nombre || 'Impresión 3D'}
                </span>
                <h5 className="card-title fw-bold">{prod.nombre}</h5>
                <p className="fs-5 fw-bold mt-auto mb-3" style={{ color: '#4A6FA5' }}>
                  ${Number(prod.precio).toLocaleString('es-CL')}
                </p>
                <div className="d-flex gap-2">
                  <button
                    className="btn btn-inprime flex-grow-1"
                    onClick={() => agregarAlCarrito(prod)}
                    disabled={prod.stock <= 0}
                  >
                    {prod.stock > 0 ? 'Agregar al Carrito' : 'Sin Stock'}
                  </button>
                  {verDetalle && (
                    <button
                      className="btn btn-outline-secondary"
                      onClick={() => verDetalle(prod)}
                    >
                      Ver
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}