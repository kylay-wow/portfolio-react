
import { Link, useParams } from 'react-router-dom'
import useFetch from '../hooks/useFetch'

function ProjectDetail() {
    const { name } = useParams()

    const { data: project, loading, error } = useFetch(
        `https://api.github.com/repos/kylay-wow/${name}`
    )

    const { data: commits, loading: commitsLoading, error: commitsError } = useFetch(
        `https://api.github.com/repos/kylay-wow/${name}/commits?per_page=3`
    )

    if (loading) return <p>Loading project...</p>

    if (error) {
        return (
            <section className="projects">
                <h2>Project not found.</h2>
                <p>{error}</p>
                <Link to="/projects" className="hero-link">
                    BACK TO PROJECTS
                </Link>
            </section>
        )
    }

    return (
        <section className="projects">

            <span className="section-number">PROJECT DETAILS</span>

            <div className="proj-description">
                <div className="project-top">
                    <span>#{project.id}</span>
                    <span className="project-type">
                        {project.language || 'Other'}
                    </span>
                </div>

                <h3>{project.name}</h3>

                <p>
                    {project.description || 'No description available.'}
                </p>

                <div className="project-tech">
                    <span>Stars: {project.stargazers_count}</span>
                    <span>Forks: {project.forks_count}</span>
                </div>

                <p>
                    <a href={project.html_url} target="_blank" rel="noreferrer">
                        VIEW ON GITHUB ↗
                    </a>
                </p>
            </div>

            <div className="commit-section">
                <h3>LATEST COMMITS</h3>

                {commitsLoading && <p>Loading commits...</p>}

                {commitsError && <p>Could not load commits.</p>}

                {commits && commits.map(commit => (
                    <div className="project-note" key={commit.sha}>
                        <p>{commit.commit.message}</p>
                        <small>
                            {commit.commit.author?.name} · {' '}
                            {new Date(commit.commit.author?.date).toLocaleDateString()}
                        </small>
                    </div>
                ))}
            </div>

            <Link to="/projects" className="hero-link">
                ← BACK TO PROJECTS
            </Link>

        </section>
    )
}

export default ProjectDetail
