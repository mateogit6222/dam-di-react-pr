import { useEffect, useRef, useState } from 'react';
import ResumenKPIs from './ResumenKPIs.jsx';

// ============================================================================
// [CLAVE EXPOSICIÓN 6] DEMO INTEGRADORA DE TODAS LAS CARACTERÍSTICAS DE JSX
// ----------------------------------------------------------------------------
// Este componente reúne en un caso real de aula:
// - Fragmentos (<>...</>) y atributos camelCase (className, onClick, onChange)
// - Expresiones JS { } y estilos en línea dinámicos style={{ }}
// - Renderizado condicional (ternario + && booleano seguro)
// - Listas con .map() y key única estable
// - Comunicación mediante props y composición de componentes
// ============================================================================

const STORAGE_KEY = 'dam_di_expedientes_v1';

const EXPEDIENTES_INICIALES = [
  { id: 101, nombre: 'Lucía Serrano', nota: 8.7, modulos: ['DI', 'PSP', 'AD'] },
  { id: 102, nombre: 'Marcos Vega', nota: 4.3, modulos: ['DI', 'SGE'] },
  { id: 103, nombre: 'Sofía Navarro', nota: 9.5, modulos: ['DI', 'PSP', 'AD', 'PMDM'] }
];

// Lee los expedientes guardados en localStorage con respaldo seguro a los datos iniciales
function cargarExpedientesIniciales() {
  try {
    const guardado = localStorage.getItem(STORAGE_KEY);
    if (!guardado) return EXPEDIENTES_INICIALES;
    const parseado = JSON.parse(guardado);
    return Array.isArray(parseado) ? parseado : EXPEDIENTES_INICIALES;
  } catch {
    return EXPEDIENTES_INICIALES;
  }
}

function TarjetaExpediente({ alumno, seleccionado, onSeleccionar }) {
  const aprobado = alumno.nota >= 5;

  return (
    <article
      className="box"
      style={{
        borderColor: seleccionado ? 'var(--primary)' : 'var(--border)',
        borderWidth: seleccionado ? '2px' : '1px'
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3 style={{ margin: 0 }}>{alumno.nombre}</h3>
        <span className={`badge ${aprobado ? 'badge-ok' : 'badge-fail'}`}>
          {aprobado ? `Aprobado (${alumno.nota})` : `Pendiente (${alumno.nota})`}
        </span>
      </div>

      {alumno.modulos.length > 0 && (
        <div className="btn-row" style={{ marginTop: '0.6rem' }}>
          {alumno.modulos.map((mod) => (
            <span key={`${alumno.id}-${mod}`} className="code-inline">
              {mod}
            </span>
          ))}
        </div>
      )}

      <div className="btn-row">
        <button type="button" className="btn" onClick={() => onSeleccionar(alumno)}>
          {seleccionado ? 'Expediente seleccionado' : 'Seleccionar expediente'}
        </button>
      </div>
    </article>
  );
}

export default function DemoIntegradora() {
  const [expedientes, setExpedientes] = useState(cargarExpedientesIniciales);
  const [soloAprobados, setSoloAprobados] = useState(false);
  const [busqueda, setBusqueda] = useState('');
  const [orden, setOrden] = useState('nota-desc');
  const [seleccionado, setSeleccionado] = useState(null);
  const omitirGuardadoRef = useRef(false);

  // Estado controlado del formulario de alta de nuevos expedientes
  const [nuevoNombre, setNuevoNombre] = useState('');
  const [nuevaNota, setNuevaNota] = useState('');
  const [nuevosModulos, setNuevosModulos] = useState('');
  const [errorFormulario, setErrorFormulario] = useState('');

  // Persistencia automática en localStorage cada vez que cambian los expedientes
  useEffect(() => {
    if (omitirGuardadoRef.current) {
      omitirGuardadoRef.current = false;
      return;
    }
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(expedientes));
    } catch {
      // Si localStorage no está disponible o está lleno, evitamos romper la interfaz
    }
  }, [expedientes]);

  const restablecerDatosIniciales = () => {
    omitirGuardadoRef.current = true;
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignoramos errores de almacenamiento en entornos restringidos
    }
    setExpedientes(EXPEDIENTES_INICIALES);
    setSeleccionado(null);
    setBusqueda('');
    setSoloAprobados(false);
    setOrden('nota-desc');
  };

  const manejarAltaExpediente = (e) => {
    e.preventDefault();
    const nombreLimpio = nuevoNombre.trim();
    const notaNumerica = Number(nuevaNota);

    if (!nombreLimpio) {
      setErrorFormulario('El nombre completo del alumno es obligatorio.');
      return;
    }

    if (nuevaNota === '' || Number.isNaN(notaNumerica) || notaNumerica < 0 || notaNumerica > 10) {
      setErrorFormulario('La nota debe ser un número comprendido entre 0 y 10.');
      return;
    }

    // Parseamos los módulos separados por comas eliminando vacíos y duplicados
    const modulosLimpios = [
      ...new Set(
        nuevosModulos
          .split(',')
          .map((mod) => mod.trim().toUpperCase())
          .filter(Boolean)
      )
    ];

    const nuevoExpediente = {
      id: Date.now(),
      nombre: nombreLimpio,
      nota: Math.round(notaNumerica * 10) / 10,
      modulos: modulosLimpios
    };

    setExpedientes((prev) => [nuevoExpediente, ...prev]);
    setNuevoNombre('');
    setNuevaNota('');
    setNuevosModulos('');
    setErrorFormulario('');
  };

  // Filtrado combinable por nombre y estado académico
  const termino = busqueda.trim().toLowerCase();
  const listaFiltrada = expedientes.filter((alumno) => {
    const coincideNombre = alumno.nombre.toLowerCase().includes(termino);
    const cumpleNota = soloAprobados ? alumno.nota >= 5 : true;
    return coincideNombre && cumpleNota;
  });

  // Ordenación sin mutar el array filtrado
  const listaOrdenada = [...listaFiltrada].sort((a, b) => {
    if (orden === 'nota-asc') return a.nota - b.nota;
    if (orden === 'nombre-asc') return a.nombre.localeCompare(b.nombre, 'es');
    return b.nota - a.nota;
  });

  return (
    <>
      <section className="card">
        <h2>6. Ejemplo Integrador: Panel de Expedientes DAM2</h2>
        <p className="subtitle">
          Composición de componentes reutilizables aplicando todas las reglas de JSX.
        </p>

        {/* Cuadro de mando dinámico calculado sobre la lista filtrada */}
        <ResumenKPIs alumnos={listaOrdenada} />

        {/* Formulario controlado para dar de alta nuevos expedientes */}
        <form className="box" onSubmit={manejarAltaExpediente} style={{ marginBottom: '1rem' }}>
          <h3 style={{ marginTop: 0 }}>Nuevo expediente académico</h3>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '0.75rem',
              alignItems: 'end'
            }}
          >
            <div>
              <label htmlFor="alta-nombre" style={{ fontSize: '0.88rem', fontWeight: 600 }}>
                Nombre completo *
              </label>
              <input
                id="alta-nombre"
                type="text"
                className="input"
                placeholder="Ej.: Mateo García"
                value={nuevoNombre}
                onChange={(e) => {
                  setNuevoNombre(e.target.value);
                  if (errorFormulario) setErrorFormulario('');
                }}
              />
            </div>

            <div>
              <label htmlFor="alta-nota" style={{ fontSize: '0.88rem', fontWeight: 600 }}>
                Nota (0 a 10) *
              </label>
              <input
                id="alta-nota"
                type="number"
                min={0}
                max={10}
                step="0.1"
                className="input"
                placeholder="Ej.: 8.5"
                value={nuevaNota}
                onChange={(e) => {
                  setNuevaNota(e.target.value);
                  if (errorFormulario) setErrorFormulario('');
                }}
              />
            </div>

            <div>
              <label htmlFor="alta-modulos" style={{ fontSize: '0.88rem', fontWeight: 600 }}>
                Módulos (separados por comas)
              </label>
              <input
                id="alta-modulos"
                type="text"
                className="input"
                placeholder="Ej.: DI, PSP, AD"
                value={nuevosModulos}
                onChange={(e) => setNuevosModulos(e.target.value)}
              />
            </div>

            <div>
              <button type="submit" className="btn" style={{ width: '100%' }}>
                Añadir expediente
              </button>
            </div>
          </div>

          {errorFormulario && (
            <p className="alert-error" role="alert">
              {errorFormulario}
            </p>
          )}
        </form>

        {/* Controles de búsqueda, filtro y ordenación */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
            gap: '0.75rem',
            marginBottom: '1rem',
            alignItems: 'end'
          }}
        >
          <div>
            <label htmlFor="buscador-expedientes" style={{ fontSize: '0.88rem', fontWeight: 600 }}>
              Buscar alumno por nombre:
            </label>
            <input
              id="buscador-expedientes"
              type="search"
              className="input"
              placeholder="Ej.: Lucía, Marcos..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
            />
          </div>

          <div>
            <label htmlFor="orden-expedientes" style={{ fontSize: '0.88rem', fontWeight: 600 }}>
              Ordenar por:
            </label>
            <select
              id="orden-expedientes"
              className="input"
              value={orden}
              onChange={(e) => setOrden(e.target.value)}
            >
              <option value="nota-desc">Nota: mayor a menor</option>
              <option value="nota-asc">Nota: menor a mayor</option>
              <option value="nombre-asc">Nombre: A-Z</option>
            </select>
          </div>

          <div>
            <button
              type="button"
              className="btn btn-secondary"
              style={{ width: '100%' }}
              onClick={() => setSoloAprobados((prev) => !prev)}
            >
              {soloAprobados ? 'Mostrar todos los alumnos' : 'Solo aprobados (>= 5)'}
            </button>
          </div>

          <div>
            <button
              type="button"
              className="btn btn-danger"
              style={{ width: '100%' }}
              onClick={restablecerDatosIniciales}
            >
              Restablecer datos iniciales
            </button>
          </div>
        </div>

        {seleccionado && (
          <div style={{ marginBottom: '1rem' }}>
            <span className="pill">
              Seleccionado: {seleccionado.nombre} (ID #{seleccionado.id})
            </span>
          </div>
        )}

        {listaOrdenada.length === 0 ? (
          <p className="empty-state">No se encontraron expedientes con esos criterios</p>
        ) : (
          <div className="grid-2">
            {listaOrdenada.map((alumno) => (
              <TarjetaExpediente
                key={alumno.id}
                alumno={alumno}
                seleccionado={seleccionado?.id === alumno.id}
                onSeleccionar={setSeleccionado}
              />
            ))}
          </div>
        )}

        <p className="file-hint">
          Archivo para mostrar en VS Code: <code className="code-inline">src/components/06_DemoIntegradora.jsx</code>
        </p>
      </section>
    </>
  );
}
