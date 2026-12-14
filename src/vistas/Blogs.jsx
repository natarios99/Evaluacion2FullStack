import React, { useState } from 'react';
import '/css/blogs.css';

export default function Blogs() {
  const [blogSeleccionado, setBlogSeleccionado] = useState(null);

  const MATERIALES_3D = [
  {
    id: 1,
    nombre: 'PLA (Ácido Poliláctico)',
    uso: 'Ideal para Figuras, Trofeos y Decoración',
    resistencia: 'Media • Acabado superficial liso y gran variedad de colores',
    temperatura: 'Extrusor: 200 °C | Cama: 60 °C',
    descripcion:
      'Es nuestro material principal para figuras detalladas, trofeos conmemorativos y maquetas visuales. Biodegradable, sin olores y con excelente definición de detalles finos.',
    imagen: '/copa-mundo.jpg'
  },
  {
    id: 2,
    nombre: 'PETG (Glicol de Tereftalato de Polietileno)',
    uso: 'Ideal para Piezas Mecánicas y Prototipos Funcionales',
    resistencia: 'Alta • Resistente a impactos, humedad y temperatura',
    temperatura: 'Extrusor: 235 °C | Cama: 80 °C',
    descripcion:
      'Combina la facilidad de impresión del PLA con la durabilidad técnica. Recomendado para soportes, engranajes, carcasas y prototipos sometidos a esfuerzo físico.',
    imagen: '/trofeo-engranaje.jpg'
  },
  {
    id: 3,
    nombre: 'TPU Flexible (Elastómero Termoplástico)',
    uso: 'Ideal para Prototipos de Calzado, Juntas y Amortiguadores',
    resistencia: 'Muy Alta • Flexible, elástico y resistente a la abrasión',
    temperatura: 'Extrusor: 220 °C | Cama: 50 °C',
    descripcion:
      'Material gomoso con memoria elástica. Lo utilizamos en prototipos de suelas, calzado ergonómico, fundas protectoras y piezas que requieren absorción de impacto.',
    imagen: '/prototipo-calzado.jpg'
  },
  {
    id: 4,
    nombre: 'Resina Fotosensible UV (SLA / MSLA)',
    uso: 'Ideal para Miniaturas Ultra Detalladas y Joyería',
    resistencia: 'Precisión micrométrica • Acabado tipo inyección',
    temperatura: 'Curado UV 405 nm',
    descripcion:
      'Permite capas invisibles de hasta 0.02 mm. Perfecta para rostros, insignias pequeñas, medallas con relieve fino y modelos de exhibición de alta exigencia estética.',
    imagen: '/medalla-ecuestre.jpg'
  }
];
  return (
    <div className="container my-5">
      <div className="hero-inprime p-4 mb-5 d-flex flex-column flex-md-row align-items-center justify-content-between">
        <div>
          <span className="badge badge-inprime mb-2">Centro Técnico In.Prime</span>
          <h2 className="fw-bold mb-1">Guía de Materiales de Impresión 3D</h2>
          <p className="mb-0 text-light">
            Conoce qué polímero o resina utilizamos según el acabado y resistencia que necesita tu pedido.
          </p>
        </div>
        <img
          src="/mascota-holograma.jpg"
          alt="Guía de materiales In.Prime"
          className="rounded-circle mt-3 mt-md-0"
          style={{ width: '95px', height: '95px', objectFit: 'cover', border: '2px solid #38BDF8' }}
        />
      </div>

      <div className="row g-4">
        {MATERIALES_3D.map((mat) => (
          <div className="col-md-6" key={mat.id}>
            <div className="card card-inprime h-100 bg-white overflow-hidden">
              <div className="row g-0 h-100">
                <div className="col-sm-4">
                  <img
                    src={mat.imagen}
                    alt={mat.nombre}
                    className="w-100 h-100"
                    style={{ objectFit: 'cover', minHeight: '180px' }}
                  />
                </div>
                <div className="col-sm-8">
                  <div className="card-body d-flex flex-column h-100">
                    <span className="badge bg-primary align-self-start mb-2">{mat.uso}</span>
                    <h5 className="fw-bold" style={{ color: '#0D1B2A' }}>{mat.nombre}</h5>
                    <p className="small text-muted mb-2">{mat.descripcion}</p>
                    <div className="mt-auto pt-2 border-top small">
                      <div><strong>Propiedades:</strong> {mat.resistencia}</div>
                      <div className="text-secondary"><strong>Parámetros:</strong> {mat.temperatura}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}