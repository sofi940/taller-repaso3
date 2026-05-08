import { Link, useParams } from 'react-router-dom'
import data from '../data.json'

function ProjectDetail() {

  const { id } = useParams()

  const project = data.find(
    p => p.id === Number(id)
  )

  if (!project) {
    return <h1>Proyecto no encontrado</h1>
  }

  return (
    <div className="container">

      <header className="header">

        <h1 className="logo">
          Cero Emisiones <span>•</span>
        </h1>

        <p className="portal-text">
          Portal de Gestión Solar
        </p>

      </header>

      <div className="detail-container">

        <Link className="back-link" to="/">
          ← Volver al listado
        </Link>

        <h1 className="detail-title">
          {project.name}
        </h1>

        <p className="detail-location">
          {project.location}
        </p>

        <div className="info-grid">

          <div className="info-box">
            <h4>CAPACIDAD</h4>
            <p>{project.capacity} kWh</p>
          </div>

          <div className="info-box">
            <h4>ESTADO ACTUAL</h4>
            <p>{project.status}</p>
          </div>

        </div>

        <h3 className="description-title">
          Descripción del Sistema
        </h3>

        <p className="description-text">
          {project.description}
        </p>

      </div>
    </div>
  )
}

export default ProjectDetail