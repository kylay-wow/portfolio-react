
import { Link } from 'react-router-dom'

function Home() {
    return (
        <section className="hero" id="home">

            <div className="hero-content">
                <p className="eyebrow">
                    <span className="lime-line"></span>
                    CYBERSECURITY & DIGITAL FORENSICS
                </p>

                <h1>
                    NOT JUST<br />
                    <span className="outline-text">CURIOUS.</span><br />
                    <span className="lime-text">ALWAYS</span>{' '}
                    <span className="last-word">EXPLORING.</span>
                </h1>

                <p className="hero-description">
                    Hi, I'm Kylie — a cybersecurity and digital forensics
                    student currently on exchange at Gachon University
                    in South Korea.
                </p>

                <Link to="/projects" className="hero-link">
                    EXPLORE MY WORK
                    <span>↗</span>
                </Link>
            </div>

            <div className="hero-visual">
                <div className="image-label">
                    <span>FIG. 001</span>
                    <span>THE HUMAN BEHIND THE CODE</span>
                </div>

                <div className="image-frame">
                    <img src={`${import.meta.env.BASE_URL}profile%20pic.jpeg`} alt="Portrait of Kylie" />
                    <span className="image-number">KG—01</span>
                </div>

                <div className="vertical-label">
                    BUILT ON CURIOSITY — EST. 2026
                </div>
            </div>

            <div className="hero-bottom">
                <span>SCROLL TO EXPLORE</span>
                <span>01 / 04</span>
            </div>

        </section>
    )
}

export default Home
