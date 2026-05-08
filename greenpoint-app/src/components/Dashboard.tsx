import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import type { Project } from '../types/Project'
import data from '../data.json'

function Dashboard() {

  const [projects, setProjects] = useState<Project[]>([])
  const [filter, setFilter] = useState('Todos')

  useEffect(() => {
    setProjects(data as Project[])
  }, [])

  const filteredProjects =
    filter === 'Todos'
      ? projects
      : projects.filter(project => project.status === filter)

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

      <div className="top-section">

        <h2 className="title">
          Proyectos Instalados
        </h2>

        <select
          className="filter-select"
          onChange={(e) => setFilter(e.target.value)}
        >

          <option value="Todos">
            Filtrar por estado
          </option>

          <option value="Activo">Activo</option>
          <option value="Mantenimiento">Mantenimiento</option>
          <option value="Pendiente">Pendiente</option>

        </select>

      </div>

      <div className="projects-grid">

        {filteredProjects.map(project => (

          <div className="project-card" key={project.id}>

            <div>

              <div className="status">
                {project.status}
              </div>

              <h2>{project.name}</h2>

              <p className="location">
                {project.location}
              </p>

            </div>

            <Link
              className="detail-link"
              to={`/proyecto/${project.id}`}
            >
              Ver parámetros técnicos →
            </Link>

          </div>

        ))}

      </div>
    </div>
  )
}

export default Dashboard