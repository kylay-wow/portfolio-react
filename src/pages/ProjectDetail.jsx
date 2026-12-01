
import { Link, useParams } from 'react-router-dom'
import { projects } from '../data'

function ProjectDetail() {
    const { id } = useParams()

    const project = projects.find(project => project.id === id)

    if (!project) {
        return (
            <section className="projects">
                <h2>Project not found.</h2>
                <Link to="/projects" className="hero-link">
                    BACK TO PROJECTS
                </Link>
            </section>
        )
    }

    return (
        <section className="projects">

            <span className="section-number">PROJECT {project.number}</span>

            <div className="proj-description">
                <div className="project-top">
                    <span>{project.number}</span>
                    <span className="project-type">{project.type}</span>
                </div>

                <h3>{project.title}</h3>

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
            </div>

            <Link to="/#projects" className="hero-link">
                ← BACK TO PROJECTS
            </Link>

        </section>
    )
}

export default ProjectDetail
