
import { useState } from 'react'
import { Link } from 'react-router-dom'
import useFetch from '../hooks/useFetch'

function Projects() {
    const [activeFilter, setActiveFilter] = useState('ALL')

    const { data, loading, error } = useFetch(
        'https://api.github.com/users/kylay-wow/repos?per_page=100&sort=updated'
    )

    const languages = data
        ? ['ALL', ...new Set(
            data.map(project => project.language).filter(Boolean)
        )]
        : ['ALL']

    const filteredProjects = data
        ? activeFilter === 'ALL'
            ? data
            : data.filter(project => project.language === activeFilter)
        : []

    return (
        <section className="projects" id="projects">

            <div className="section-title-row">
                <div>
                    <span className="section-number">04 — SELECTED WORK</span>
                    <h2>SELECTED <span className="lime-text">WORK.</span></h2>
                </div>
            </div>

            {loading && <p>Loading projects...</p>}

            {error && <p>{error}</p>}

            {data && (
                <>
                    <div className="project-filters">
                        {languages.map(filter => (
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
                        SHOWING {filteredProjects.length} / {data.length} PROJECTS
                    </p>

                    <div className="proj-container">
                        {filteredProjects.map(project => (
                            <Link
                                to={`/projects/${project.name}`}
                                className="proj-description"
                                key={project.id}
                                style={{ textDecoration: 'none' }}
                            >
                                <div className="project-top">
                                    <span>#{project.id}</span>
                                    <span className="project-type">
                                        {project.language || 'Other'}
                                    </span>
                                </div>

                                <h3>
                                    {project.name}
                                    <span className="project-arrow">↗</span>
                                </h3>

                                <p>
                                    {project.description || 'No description available.'}
                                </p>

                                <div className="project-tech">
                                    <span>{project.language || 'Not specified'}</span>
                                </div>
                            </Link>
                        ))}
                    </div>
                </>
            )}

        </section>
    )
}

export default Projects
