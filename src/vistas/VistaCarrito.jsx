import React, { useState } from 'react';

const URL_API = 'http://localhost:8081/api/v1';

export default function VistaCarrito({
  carrito = [],
  actualizarCantidad,
  eliminarDelCarrito,
  vaciarCarrito,
  cambiarVista
}) {
  const [procesando, setProcesando] = useState(false);
  const [errorPago, setErrorPago] = useState('');

  const emailUsuario = localStorage.getItem('usuarioEmail') || '';

  const totalCompra = carrito.reduce(
    (acum, item) => acum + Number(item.precio) * Number(item.cantidad),
    0
  );

  const irAPasarelaDePago = async () => {
    setErrorPago('');

    if (!emailUsuario) {
      alert('Debes iniciar sesión para continuar al pago.');
      if (cambiarVista) cambiarVista('iniciar-sesion');
      return;
    }

    if (carrito.length === 0 || totalCompra <= 0) return;

    setProcesando(true);

    const montoEntero = Math.round(totalCompra);

    const payloadBoleta = {
      total: montoEntero,
      detalles: carrito.map((item) => ({
        productoId: item.id,
        cantidad: item.cantidad,
        precioUnitario: Math.round(Number(item.precio))
      }))
    };
    localStorage.setItem('carritoPendiente', JSON.stringify(payloadBoleta));

    try {
      const respuesta = await fetch(`${URL_API}/pagos/webpay/crear`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token') || ''}`
        },
        body: JSON.stringify({
          total: montoEntero
        })
      });

      if (!respuesta.ok) {
        const textoError = await respuesta.text();
        throw new Error(textoError || 'Error al iniciar pago en Webpay');
      }

      const data = await respuesta.json();

      if (data.url && data.token) {
        const form = document.createElement('form');
        form.method = 'POST';
        form.action = data.url;

        const inputToken = document.createElement('input');
        inputToken.type = 'hidden';
        inputToken.name = 'token_ws';
        inputToken.value = data.token;

        form.appendChild(inputToken);
        document.body.appendChild(form);
        form.submit();
      } else {
        throw new Error('Transbank no devolvió URL y token.');
      }
    } catch (error) {
      console.error('Error al conectar con Webpay:', error);
      setErrorPago('No se pudo conectar con Webpay. Verifica que el backend esté activo.');
      setProcesando(false);
    }
  };

  if (carrito.length === 0) {
    return (
      <div className="container py-5 text-center">
        <h3>Tu carrito está vacío</h3>
        <p className="text-muted">Agrega productos desde el catálogo para continuar.</p>
        <button
          className="btn btn-primary mt-2"
          onClick={() => cambiarVista && cambiarVista('inicio')}
        >
          Ver Productos
        </button>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <h2 className="mb-4">Carrito de Compras</h2>

      <div className="row g-4">
        <div className="col-lg-8">
          <div className="card shadow-sm p-3">
            {carrito.map((item) => (
              <div
                key={item.id}
                className="d-flex align-items-center justify-content-between border-bottom py-3"
              >
                <div className="d-flex align-items-center gap-3">
                  <img
                    src={item.imagen || '/Zapatillasrunning.webp'}
                    alt={item.nombre}
                    style={{ width: '65px', height: '65px', objectFit: 'cover', borderRadius: '8px' }}
                  />
                  <div>
                    <h6 className="mb-1">{item.nombre}</h6>
                    <span className="text-muted small">
                      ${Number(item.precio).toLocaleString('es-CL')} c/u
                    </span>
                  </div>
                </div>

                <div className="d-flex align-items-center gap-2">
                  <button
                    className="btn btn-outline-secondary btn-sm"
                    onClick={() => actualizarCantidad && actualizarCantidad(item.id, item.cantidad - 1)}
                  >
                    -
                  </button>
                  <span className="px-2">{item.cantidad}</span>
                  <button
                    className="btn btn-outline-secondary btn-sm"
                    onClick={() => actualizarCantidad && actualizarCantidad(item.id, item.cantidad + 1)}
                  >
                    +
                  </button>
                  <button
                    className="btn btn-outline-danger btn-sm ms-2"
                    onClick={() => eliminarDelCarrito && eliminarDelCarrito(item.id)}
                  >
                    Eliminar
                  </button>
                </div>
              </div>
            ))}

            {vaciarCarrito && (
              <div className="mt-3 text-end">
                <button className="btn btn-outline-secondary btn-sm" onClick={vaciarCarrito}>
                  Vaciar carrito
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="col-lg-4">
          <div className="card shadow-sm p-4">
            <h5 className="mb-3">Resumen de Compra</h5>

            {errorPago && (
              <div className="alert alert-danger py-2 small" role="alert">
                {errorPago}
              </div>
            )}

            <hr />

            <div className="d-flex justify-content-between mb-3">
              <span>Total a pagar:</span>
              <strong className="fs-5">${Math.round(totalCompra).toLocaleString('es-CL')}</strong>
            </div>

            <button
              className="btn btn-success w-100"
              onClick={irAPasarelaDePago}
              disabled={procesando}
            >
              {procesando ? 'Redirigiendo a Webpay...' : 'Pagar con Webpay'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}