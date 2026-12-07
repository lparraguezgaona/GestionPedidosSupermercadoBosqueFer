# Bosquefer – Sistema de gestión de pedidos (interfaz de usuario)

Implementación en HTML5, CSS3 y JavaScript (sin dependencias) de las interfaces diseñadas en Figma (Evaluación 2) para la cadena de supermercados Bosquefer.

## Cómo ejecutar
1. Descargar o clonar el repositorio.
2. Abrir `index.html` en el navegador (no requiere servidor ni instalación).

## Credenciales de prueba
| Perfil | Usuario | Contraseña |
|--------|---------|------------|
| admin  | `admin` | `admin123` |
| user   | `user`  | `user123`  |

Tres contraseñas incorrectas seguidas bloquean el formulario con un modal. Los datos viven en memoria: al recargar vuelven a los valores iniciales.

## Estructura
- `index.html`: página única con `#app` (HEAD, BODY y FOOT se generan con la misma plantilla en todas las vistas).
- `css/styles.css`: estilos, paleta 60-30-10, glassmorfismo y diseño responsivo.
- `js/core.js`: estado, datos de ejemplo, modales, rutas (`#/vista`) y plantilla HEAD/FOOT.
- `js/auth.js`: login y dashboards. `js/pedidos.js`: RIU 4 y 5. `js/productos.js`: RIU 6. `js/proceso.js`: RIU 7. `js/main.js`: arranque.

## Reglas de acceso (RIU 8, 9 y 10)
Cada perfil tiene una lista de vistas permitidas. Si se escribe en la URL una vista del otro perfil, el sistema redirige al Home y avisa con un modal. Sin sesión, solo se muestra el login.
