// ============================================================================
// Componente reutilizable de cuadro de mando (KPIs) para el panel de expedientes.
// Recibe la lista actual de alumnos filtrada y calcula los indicadores en vivo.
// ============================================================================

export default function ResumenKPIs({ alumnos = [] }) {
  const totalAlumnos = alumnos.length;

  const notaMedia =
    totalAlumnos > 0
      ? (alumnos.reduce((acumulado, alumno) => acumulado + alumno.nota, 0) / totalAlumnos).toFixed(2)
      : '0.00';

  const totalAprobados = alumnos.filter((alumno) => alumno.nota >= 5).length;

  const porcentajeAprobados =
    totalAlumnos > 0
      ? ((totalAprobados / totalAlumnos) * 100).toFixed(1)
      : '0.0';

  return (
    <section aria-label="Resumen de indicadores académicos" className="kpi-grid">
      <article className="kpi-card">
        <span className="kpi-label">Total de alumnos</span>
        <strong className="kpi-value">{totalAlumnos}</strong>
      </article>

      <article className="kpi-card">
        <span className="kpi-label">Nota media del grupo</span>
        <strong className="kpi-value">{notaMedia}</strong>
      </article>

      <article className="kpi-card">
        <span className="kpi-label">Porcentaje de aprobados</span>
        <strong className="kpi-value">{porcentajeAprobados}%</strong>
      </article>
    </section>
  );
}
