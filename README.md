# M10.2. JSX con React — Evolución de Aplicación React (DAM2)

**Autor:** Mateo García Carrasco  
**Módulo:** Desarrollo de Interfaces — 2.º CFGS en Desarrollo de Aplicaciones Multiplataforma (DAM)  
**Repositorio GitHub:** https://github.com/mateogit6222/dam-di-react-pr  
**Aplicación en producción (Vercel):** https://dam-di-react-pr.vercel.app

Aplicación didáctica interactiva construida con **React 18 + Vite** y evolucionada con los **10 tickets del backlog** de Desarrollo de Interfaces.

---

## Resumen de mejoras implementadas (10 Tickets)

1. **Ticket 01 — Identidad Corporativa y Selector de Tema (`src/App.jsx`, `src/index.css`):** Botón en `<header>` para alternar entre modo oscuro y modo claro mediante clases CSS en el contenedor principal, más `<footer>` corporativo con autor, módulo y año dinámico (`{new Date().getFullYear()}`).
2. **Ticket 02 — Validación Reactiva de Formulario (`src/components/01_SintaxisYFragmentos.jsx`):** `<input id="campo-alumno" />` controlado con `useState`, aviso de error en rojo con `role="alert"` si tiene menos de 3 caracteres y saludo personalizado en tiempo real a partir de 3 caracteres.
3. **Ticket 03 — Calculadora Fiscal con IVA y Descuentos (`src/components/02_ExpresionesYEstilos.jsx`):** Selector `<select>` de IVA (`21%` General, `10%` Reducido, `4%` Superreducido), descuento numérico (`0`–`50` %), desglose completo con 2 decimales y total final resaltado en verde con `style={{ ... }}` cuando el descuento es mayor que `0`.
4. **Ticket 04 — Corrección de "La Trampa del 0" y Estado Vacío (`src/components/03_RenderizadoCondicional.jsx`):** Eliminación del fallo `notificaciones && ...`, botón `"Marcar todas como leídas"` deshabilitado con `disabled={notificaciones === 0}` y mensaje informativo cuando no hay avisos pendientes.
5. **Ticket 05 — Buscador en Tiempo Real y Control de Duplicados (`src/components/04_ListasYKeys.jsx`):** Prevención de módulos duplicados por nombre (insensible a mayúsculas/minúsculas) con aviso de error, buscador en tiempo real por nombre o código y contador `"Mostrando X de Y módulos"`.
6. **Ticket 06 — Auditoría de Eventos y Banco de Pruebas XSS (`src/components/05_EventosYSeguridadXSS.jsx`):** Historial de los últimos 5 eventos con `.map()` y `key` única, botón `"Limpiar historial"` y 3 botones para cargar payloads XSS de prueba y comprobar su escapado seguro en JSX.
7. **Ticket 07 — Buscador y Ordenación de Expedientes (`src/components/06_DemoIntegradora.jsx`):** Buscador por nombre combinable con `"Solo aprobados"`, `<select>` de ordenación (`Nota: mayor a menor`, `Nota: menor a mayor`, `Nombre: A-Z`) y estado vacío informativo.
8. **Ticket 08 — Alta Dinámica de Expedientes (`src/components/06_DemoIntegradora.jsx`):** Gestión de expedientes con `useState` y formulario controlado (`Nombre completo`, `Nota` entre 0 y 10, `Módulos` separados por comas) con asignación de `id` único y limpieza automática al enviar.
9. **Ticket 09 — Cuadro de Mando KPIs (`src/components/ResumenKPIs.jsx`, `src/components/06_DemoIntegradora.jsx`):** Componente reutilizable `<ResumenKPIs alumnos={...} />` con 3 indicadores dinámicos: *Total de alumnos*, *Nota media del grupo* (2 decimales) y *Porcentaje de aprobados* (`%`).
10. **Ticket 10 — Persistencia en `localStorage` y Build de Producción (`src/components/06_DemoIntegradora.jsx`):** Guardado y carga automática en `localStorage`, botón `"Restablecer datos iniciales"` y verificación de build limpio sin warnings ni errores.

---

## Puesta en marcha local

1. Instala las dependencias:
   ```bash
   npm install
   ```
2. Inicia el servidor de desarrollo:
   ```bash
   npm run dev
   ```
   Se abrirá en `http://localhost:5173`.
3. Genera la compilación de producción (en `dist/`):
   ```bash
   npm run build
   ```

## Despliegue en Vercel

Configuración detectada automáticamente para **Vite**:
- **Framework Preset:** Vite
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Rama de producción:** `main`
