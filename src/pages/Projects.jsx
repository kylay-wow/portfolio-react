
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { projects } from '../data'

const filters = ['ALL', 'APPLICATION', 'SUSTAINABILITY', 'HACKATHON']

function Projects() {
    const [activeFilter, setActiveFilter] = useState('ALL')

    const filteredProjects = activeFilter === 'ALL'
        ? projects
        : projects.filter(project => project.category === activeFilter)

    return (
        <section className="projects" id="projects">

            <div className="section-title-row">
                <div>
                    <span className="section-number">03 — SELECTED WORK</span>
                    <h2>SELECTED <span className="lime-text">WORK.</span></h2>
                </div>
            </div>

            <div className="project-filters">
                {filters.map(filter => (
                    <button
                        key={filter}
                        type="button"
                        className={`filter-btn ${activeFilter === filter ? 'active' : ''}`}
                        onClick={() => setActiveFilter(filter)}
                    >
                        {filter}
                    </button>
                ))}
            </div>

            <p className="filter-count">
                SHOWING {filteredProjects.length} / {projects.length} PROJECTS
            </p>

            <div className="proj-container">
                {filteredProjects.map(project => (
                    <Link
                        to={`/projects/${project.id}`}
                        className="proj-description"
                        key={project.id}
                        style={{ textDecoration: 'none' }}
                    >
                        <div className="project-top">
                            <span>{project.number}</span>
                            <span className="project-type">{project.type}</span>
                        </div>

                        <h3>
                            {project.title}
                            <span className="project-arrow">↗</span>
                        </h3>

                        <p>{project.description}</p>

                        {project.technologies && (
                            <div className="project-tech">
                                {project.technologies.map(tech => (
                                    <span key={tech}>{tech}</span>
                                ))}
                            </div>
                        )}

                        {project.note && (
                            <div className="project-note">
                                {project.note}
                            </div>
                        )}
                    </Link>
                ))}
            </div>

        </section>
    )
}

export default Projects
