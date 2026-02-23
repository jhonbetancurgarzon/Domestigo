# DomestiGo

Pantalla inicial de DomestiGo con flujo de registro/login, panel de servicios y generación de órdenes.

## Flujo actual
1. Usuario puede registrarse desde la pantalla inicial.
2. Al registrarse (o iniciar sesión válido), entra al panel principal.
3. Al solicitar un servicio, se abre un formulario con opciones del servicio.
4. Al confirmar, se genera automáticamente una orden de servicio.

## Opciones al solicitar un servicio
- Nombre del cliente.
- Número de teléfono.
- Dirección.
- Producto.
- Falla reportada.
- Opción específica por servicio (ej. tipo de trabajo, equipo, tipo de limpieza, etc.).
- Fecha sugerida.
- Nivel de urgencia.
- Notas adicionales.

## Servicios disponibles
- Reparación de electrodomésticos
- Plomería
- Eléctrico
- Pintura
- Mecánica
- Envío de paquetes
- Limpieza

## Ejecutar localmente
```bash
python3 -m http.server 4173
```

Abrir `http://localhost:4173`.
